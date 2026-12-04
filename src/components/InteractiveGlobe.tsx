import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import Globe, { type GlobeMethods } from 'react-globe.gl'
import * as THREE from 'three'
import type { GeoEvent } from '../data'

const DAY_TEXTURE_URL = 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
const NIGHT_TEXTURE_URL = 'https://unpkg.com/three-globe/example/img/earth-night.jpg'
const COUNTRIES_URL =
  'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson'
const ORBIT_PERIOD_MS = 4 * 60 * 1000

type Props = {
  width: number
  height: number
  events?: GeoEvent[]
  onSelectEvent?: (event: GeoEvent) => void
  onClearSelection?: () => void
  showEventMarkers?: boolean
  interactive?: boolean
  controlsEnabled?: boolean
  arriving?: boolean
  onArrivalEnd?: () => void
  className?: string
}

type CountryFeature = {
  type: 'Feature'
  geometry: {
    type: 'Polygon' | 'MultiPolygon'
    coordinates: unknown
  }
}

export function InteractiveGlobe({
  width,
  height,
  events = [],
  onSelectEvent,
  onClearSelection,
  showEventMarkers = true,
  interactive = false,
  controlsEnabled = true,
  arriving = false,
  onArrivalEnd,
  className,
}: Props) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined)
  const containerRef = useRef<HTMLDivElement>(null)
  const eventsRef = useRef(events)
  const onSelectEventRef = useRef(onSelectEvent)
  const onClearSelectionRef = useRef(onClearSelection)
  const globeMaterialRef = useRef<THREE.ShaderMaterial | undefined>(undefined)
  const arrivingRef = useRef(arriving)
  const pointerStartRef = useRef<{ x: number; y: number; moved: boolean; eventId?: string } | null>(null)
  const [maps, setMaps] = useState<{ day: THREE.Texture; night: THREE.Texture } | null>(null)
  const [mapError, setMapError] = useState<string | null>(null)
  const [countries, setCountries] = useState<CountryFeature[]>([])
  const [countryError, setCountryError] = useState<string | null>(null)
  const [globeReady, setGlobeReady] = useState(false)
  const eventMarkers = useMemo(() => events, [events])
  eventsRef.current = events
  onSelectEventRef.current = onSelectEvent
  onClearSelectionRef.current = onClearSelection
  arrivingRef.current = arriving

  useEffect(() => {
    let active = true
    const loader = new THREE.TextureLoader()

    Promise.all([loader.loadAsync(DAY_TEXTURE_URL), loader.loadAsync(NIGHT_TEXTURE_URL)])
      .then(([day, night]) => {
        day.colorSpace = THREE.SRGBColorSpace
        night.colorSpace = THREE.SRGBColorSpace
        if (active) {
          setMaps({ day, night })
        } else {
          day.dispose()
          night.dispose()
        }
      })
      .catch((error: unknown) => {
        if (active) {
          console.error('Could not load globe textures.', error)
          setMapError('Impossible de charger les textures du globe.')
        }
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true

    fetch(COUNTRIES_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Country boundaries request failed (${response.status}).`)
        }
        return response.json() as Promise<{ features?: unknown[] }>
      })
      .then((collection) => {
        if (!Array.isArray(collection.features)) {
          throw new Error('Country boundaries response has no features array.')
        }
        const features = collection.features.filter((feature): feature is CountryFeature => {
          if (
            typeof feature !== 'object' ||
            feature === null ||
            !('type' in feature) ||
            feature.type !== 'Feature' ||
            !('geometry' in feature)
          ) {
            return false
          }
          const geometry = feature.geometry
          return (
            typeof geometry === 'object' &&
            geometry !== null &&
            'type' in geometry &&
            (geometry.type === 'Polygon' || geometry.type === 'MultiPolygon')
          )
        })
        if (active) setCountries(features)
      })
      .catch((error: unknown) => {
        if (active) {
          console.error('Could not load country boundaries.', error)
          setCountryError('Contours des continents indisponibles.')
        }
      })

    return () => {
      active = false
    }
  }, [])

  const globeMaterial = useMemo(() => {
    if (!maps) return undefined

    return new THREE.ShaderMaterial({
      uniforms: {
        dayMap: { value: maps.day },
        nightMap: { value: maps.night },
        sunDirection: { value: new THREE.Vector3(1, 0.12, 0) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          vUv = uv;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D dayMap;
        uniform sampler2D nightMap;
        uniform vec3 sunDirection;
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          float sunlight = dot(normalize(vWorldNormal), normalize(sunDirection));
          float dayBlend = smoothstep(-0.22, 0.16, sunlight);
          vec3 daySurface = texture2D(dayMap, vUv).rgb;
          vec3 cityLights = texture2D(nightMap, vUv).rgb;
          vec3 dayColor = daySurface * (0.42 + 0.58 * max(sunlight, 0.0));
          vec3 nightColor = max(cityLights * 2.0, daySurface * 0.55) + vec3(0.018, 0.027, 0.042);
          gl_FragColor = vec4(mix(nightColor, dayColor, dayBlend), 1.0);
        }
      `,
    })
  }, [maps])
  globeMaterialRef.current = globeMaterial

  useEffect(
    () => () => {
      maps?.day.dispose()
      maps?.night.dispose()
      globeMaterial?.dispose()
    },
    [globeMaterial, maps],
  )

  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return

    const controls = globe.controls()
    controls.enableRotate = true
    controls.enableZoom = false
    controls.minPolarAngle = Math.PI / 2 - Math.PI / 12
    controls.maxPolarAngle = Math.PI / 2
    controls.autoRotate = true
    controls.autoRotateSpeed = arrivingRef.current ? 2.5 : 0.45
    globe.pointOfView({ lat: 12, lng: -95, altitude: 2.5 }, 0)

    const radius = globe.getGlobeRadius()
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 0.05, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#ffe6ad' }),
    )
    const sunLight = new THREE.PointLight('#ffe6ad', 1.4, radius * 9)
    sunMesh.add(sunLight)
    globe.scene().add(sunMesh)

    let frameId = 0
    let startTime: number | null = null
    const sunDirection = new THREE.Vector3()
    const animateSun = (time: number) => {
      startTime ??= time
      const angle = ((time - startTime) / ORBIT_PERIOD_MS) * Math.PI * 2
      sunDirection.set(Math.cos(angle), 0.12, Math.sin(angle)).normalize()
      sunMesh.position.copy(sunDirection).multiplyScalar(radius * 1.4)
      globeMaterialRef.current?.uniforms.sunDirection.value.copy(sunDirection)
      frameId = requestAnimationFrame(animateSun)
    }

    frameId = requestAnimationFrame(animateSun)
    return () => {
      cancelAnimationFrame(frameId)
      globe.scene().remove(sunMesh)
      sunMesh.geometry.dispose()
      sunMesh.material.dispose()
    }
  }, [globeReady])

  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return

    globe.controls().enabled = controlsEnabled
    pointerStartRef.current = null
  }, [controlsEnabled, globeReady])

  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return

    globe.controls().autoRotateSpeed = arriving ? 2.5 : 0.45
  }, [arriving, globeReady])

  useEffect(() => {
    const globe = globeRef.current
    if (!globeReady || !globe) return

    const controls = globe.controls()
    let resumeTimer: number | undefined

    const pauseAutoRotate = () => {
      window.clearTimeout(resumeTimer)
      controls.autoRotate = false
    }
    const resumeAutoRotate = () => {
      window.clearTimeout(resumeTimer)
      resumeTimer = window.setTimeout(() => {
        controls.autoRotateSpeed = arrivingRef.current ? 2.5 : 0.45
        controls.autoRotate = true
      }, 1200)
    }

    controls.addEventListener('start', pauseAutoRotate)
    controls.addEventListener('end', resumeAutoRotate)

    return () => {
      window.clearTimeout(resumeTimer)
      controls.removeEventListener('start', pauseAutoRotate)
      controls.removeEventListener('end', resumeAutoRotate)
    }
  }, [globeReady])

  const findEventAtPointer = useCallback(
    (clientX: number, clientY: number) => {
      if (!interactive || !showEventMarkers) return null

      const globe = globeRef.current
      const canvas = containerRef.current?.querySelector('canvas')
      if (!globe || !canvas) return null

      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return null

      const pointer = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      )
      const raycaster = new THREE.Raycaster()
      globe.scene().updateMatrixWorld(true)
      globe.camera().updateMatrixWorld(true)
      raycaster.setFromCamera(pointer, globe.camera())

      const pointMeshes: THREE.Object3D[] = []
      globe.scene().traverse((object) => {
        if ('__globeObjType' in object && object.__globeObjType === 'point') {
          pointMeshes.push(object)
        }
      })

      const hit = raycaster.intersectObjects(pointMeshes, false)[0]?.object as
        | (THREE.Object3D & { __data?: unknown })
        | undefined
      const point = hit?.__data
      if (!point || typeof point !== 'object' || !('id' in point) || typeof point.id !== 'string') return null

      return eventsRef.current.find((item) => item.id === point.id) ?? null
    },
    [interactive, showEventMarkers],
  )

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return

      const selectedEvent = findEventAtPointer(event.clientX, event.clientY)
      pointerStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        moved: false,
        ...(selectedEvent ? { eventId: selectedEvent.id } : {}),
      }

      if (selectedEvent) {
        event.preventDefault()
        event.stopPropagation()
        event.currentTarget.setPointerCapture(event.pointerId)
      }
    },
    [findEventAtPointer],
  )

  const handlePointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const pointerStart = pointerStartRef.current
    if (!pointerStart || pointerStart.moved) return

    pointerStart.moved = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 4
  }, [])

  const handlePointerUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const pointerStart = pointerStartRef.current
      pointerStartRef.current = null
      if (!pointerStart || pointerStart.moved) return

      if (pointerStart.eventId) {
        event.stopPropagation()
        const selectedEvent = eventsRef.current.find((item) => item.id === pointerStart.eventId)
        if (selectedEvent && interactive && showEventMarkers) {
          const controls = globeRef.current?.controls()
          if (controls) controls.enabled = controlsEnabled
          onSelectEventRef.current?.(selectedEvent)
        }
        return
      }

      if (!interactive || !showEventMarkers) return

      const selectedEvent = findEventAtPointer(event.clientX, event.clientY)
      if (selectedEvent) {
        event.stopPropagation()
        onSelectEventRef.current?.(selectedEvent)
      } else {
        onClearSelectionRef.current?.()
      }
    },
    [controlsEnabled, findEventAtPointer, interactive, showEventMarkers],
  )

  const handlePointerCancel = useCallback(() => {
    pointerStartRef.current = null
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative ${className ?? ''}`}
      style={{ width, height }}
      aria-label="Globe terrestre interactif"
      onPointerDownCapture={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUpCapture={handlePointerUp}
      onPointerCancelCapture={handlePointerCancel}
      onLostPointerCapture={handlePointerCancel}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'transform' && arriving) {
          onArrivalEnd?.()
        }
      }}
    >
      <Globe
        ref={globeRef}
        width={width}
        height={height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl={DAY_TEXTURE_URL}
        globeMaterial={globeMaterial}
        showAtmosphere
        atmosphereColor="#5689ad"
        atmosphereAltitude={0.12}
        polygonsData={countries}
        polygonCapColor={() => 'rgba(0,0,0,0)'}
        polygonSideColor={() => 'rgba(0,0,0,0)'}
        polygonStrokeColor={() => 'rgba(180,215,235,0.62)'}
        polygonAltitude={0.001}
        ringsData={showEventMarkers ? eventMarkers : []}
        ringLat="lat"
        ringLng="lng"
        ringAltitude={0.024}
        ringColor={() => (t: number) => `rgba(255,107,107,${0.75 * (1 - t)})`}
        ringMaxRadius={2.8}
        ringPropagationSpeed={2.4}
        ringRepeatPeriod={500}
        pointsData={showEventMarkers ? eventMarkers : []}
        pointLat="lat"
        pointLng="lng"
        pointAltitude={0.018}
        pointRadius={1.2}
        pointColor={() => '#ff6b6b'}
        pointResolution={12}
        pointsMerge={false}
        pointsTransitionDuration={0}
        enablePointerInteraction={false}
        onGlobeReady={() => setGlobeReady(true)}
      />
      {mapError && (
        <p className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center text-sm text-coral" role="alert">
          {mapError}
        </p>
      )}
      {countryError && (
        <p className="absolute bottom-4 left-4 text-xs text-white/55" role="status">
          {countryError}
        </p>
      )}
    </div>
  )
}
