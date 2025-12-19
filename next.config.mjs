/** @type {import('next').NextConfig} */
const nextConfig = {
    typescript: {
        ignoreBuildErrors: true,
    },
    images: {
        unoptimized: true,
    },
    webpack: (config, { isServer, webpack }) => {
        // Only run this on the client-side build
        if (!isServer) {
            // 1. Force Webpack to ignore the 'node:' prefix completely
            config.plugins.push(
                new webpack.NormalModuleReplacementPlugin(
                    /^node:/,
                    (resource) => {
                        resource.request = resource.request.replace(
                            /^node:/,
                            ""
                        )
                    }
                )
            )

            // 2. Mock all node modules with empty objects
            config.resolve.fallback = {
                ...config.resolve.fallback,
                fs: false,
                path: false,
                https: false,
                http: false,
                stream: false,
                zlib: false,
                util: false,
                url: false,
                assert: false,
                crypto: false,
            }
        }
        return config
    },
}

export default nextConfig
