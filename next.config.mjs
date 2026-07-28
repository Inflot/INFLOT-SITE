import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

export default withNextIntl({
    output: 'standalone',
    trailingSlash: true,
    images: {
        unoptimized: true,
        formats: ['image/webp'],
    },
});
