import { createIcon } from './../createIcon'

export const XIcon = createIcon({
    displayName: 'XIcon',
    viewBox: '0 0 75 75',
    path: (
        <>
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M37.5 0C58.2107 0 75 16.7893 75 37.5C75 58.2107 58.2107 75 37.5 75C16.7893 75 0 58.2107 0 37.5C0 16.7893 16.7893 0 37.5 0Z"
                fill="black"
            />
            <path d="M58.3688 58.8333H44.9583L15.8104 17.1666H29.2208L58.3688 58.8333ZM46.5563 55.3H51.8958L27.6229 20.7H22.2833L46.5563 55.3Z" fill="white" />
            <path d="M20.0542 58.8333L35.0605 41.45L33.098 38.8479L15.798 58.8333H20.0542Z" fill="white" />
            <path d="M37.9375 33.252L39.8229 35.9375L56.0333 17.1666H51.8667L37.9375 33.252Z" fill="white" />
        </>
    ),
    defaultProps: {
        width: '24',
        height: '24'
    }
})
