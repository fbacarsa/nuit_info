export async function loadBasiliskWasm(): Promise<WebAssembly.Instance | null> {
    try {
        const response = await fetch('/basilisk_roulette.wasm')
        if (!response.ok) return null

        try {
            const { instance } = await WebAssembly.instantiateStreaming(response.clone(), {})
            return instance
        } catch {
            const { instance } = await WebAssembly.instantiate(await response.arrayBuffer(), {})
            return instance
        }
    } catch {
        return null
    }
}