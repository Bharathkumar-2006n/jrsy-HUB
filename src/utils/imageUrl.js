export function getImageUrl(imageUrl) {
    if (!imageUrl) {
        return '';
    }

    const source = imageUrl.replace(/^https?:\/\//, '');

    return `https://images.weserv.nl/?url=${encodeURIComponent(source)}&w=600&h=750&fit=contain&output=jpg`;
}