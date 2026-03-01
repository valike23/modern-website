/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
        domains: ['res.cloudinary.com'],
        formats: ["image/avif", "image/webp"],
    },
};

export default nextConfig;
