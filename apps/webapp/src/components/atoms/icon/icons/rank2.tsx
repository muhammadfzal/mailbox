import { createIcon } from './../createIcon'

export const Rank2Icon = createIcon({
    displayName: 'Rank2Icon',
    viewBox: '0 0 25 30',
    path: (
        <>
            <path d="M11.374 17.8076L17.8317 14.0793L24.8609 26.2543L20.6596 26.4341L18.4033 29.9826L11.374 17.8076Z" fill="url(#paint0_linear_5084_1739)" />
            <path d="M7.76758 14.0791L14.2253 17.8074L7.19602 29.9824L4.93966 26.4339L0.738344 26.2541L7.76758 14.0791Z" fill="url(#paint1_linear_5084_1739)" />
            <circle cx="12.7998" cy="11.395" r="10.1358" fill="white" stroke="#DADADA" />
            <path
                d="M12.5739 11.5497C13.0688 10.8947 13.6365 10.1668 13.6365 9.51181C13.6365 8.98777 13.2872 8.66753 12.6612 8.66753C11.9189 8.66753 11.4676 9.10423 11.4531 9.96305H8.74556C8.74556 7.66314 10.1284 6.23662 12.6176 6.23662C14.932 6.23662 16.2858 7.47391 16.2858 9.45358C16.2858 10.982 15.5288 11.9282 14.408 13.3984L13.7821 14.2135H16.1693V16.6299H8.70189L12.5739 11.5497Z"
                fill="#2A312B"
            />
            <defs>
                <linearGradient id="paint0_linear_5084_1739" x1="14.6029" y1="15.9434" x2="21.6321" y2="28.1184" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF3D52" />
                    <stop offset="1" stopColor="#FF6E80" />
                </linearGradient>
                <linearGradient id="paint1_linear_5084_1739" x1="10.9964" y1="15.9433" x2="3.96718" y2="28.1183" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF3D52" />
                    <stop offset="1" stopColor="#FF6E80" />
                </linearGradient>
            </defs>
        </>
    ),
    defaultProps: {
        width: '25',
        height: '30'
    }
})
