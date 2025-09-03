//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next')

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
    nx: {},
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'picsum.photos',
                pathname: '/**'
            },
            {
                protocol: 'https',
                hostname: 'g42-ai-output.s3.us-east-1.amazonaws.com',
                pathname: '/**'
            },
            {
                protocol: 'https',
                hostname: 'delivery-us1.bfl.ai',
                pathname: '/**'
            }
        ]
    },
    webpack(config) {
        // @ts-expect-error because no type possible here
        config.module.rules = config.module.rules.map((rule) => {
            if (/svg/.test(rule.test)) {
                return { ...rule, exclude: /\.svg$/i }
            }

            return rule
        })

        config.module.rules.push({
            test: /\.svg$/,
            use: ['@svgr/webpack']
        })

        return config
    }
}

const plugins = [
    // Add more Next.js plugins to this list if needed.
    withNx
]

module.exports = composePlugins(...plugins)(nextConfig)
