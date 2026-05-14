/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: [
        "react-native",
        "react-native-web",
        "nativewind",
        "react-native-css-interop",
        "react-native-reanimated",
        "lucide-react-native",
        "react-native-svg"
    ],
    webpack: (config) => {
        config.resolve.alias = {
            ...(config.resolve.alias || {}),
            "react-native$": "react-native-web",
        };
        return config;
    },
    turbopack: {
        resolveAlias: {
            "react-native": "react-native-web",
        },
    },
}

export default nextConfig
