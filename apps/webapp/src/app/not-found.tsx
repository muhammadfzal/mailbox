import Link from 'next/link'
import { Button, Layout, Typography } from '@components'

export default function NotFound() {
    return (
        <Layout gradient={false}>
            <div className="px-4 flex flex-col justify-center items-center text-foreground h-[calc(100dvh_-_64px)] text-center">
                <Typography variant="button" weight="medium" className="mb-6">
                    Error
                </Typography>
                <div className="w-[524px] max-w-full mb-9">
                    <svg className="max-w-full" width="524" height="160" viewBox="0 0 524 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M67.6314 156.831V132.246H0.123816V102.019L61.7875 15.7704H102.494V100.407H130.907L113.174 132.246H102.494V156.831H67.6314ZM38.6132 100.407H67.6314V60.7083H66.8253L38.6132 100.407Z"
                            fill="currentColor"
                        />
                        <path
                            d="M218.027 133.915C204.198 124.235 186.336 133.8 179.134 139.792C165.843 138.694 161.793 132.405 154.211 119.035C147.013 106.341 143.086 92.0759 143.086 89.0659C143.086 86.6579 145.704 84.7472 147.013 84.0929C144.5 82.8365 145.269 79.3816 145.967 77.8111L158.53 49.4123C159.368 39.4662 166.023 35.2348 169.245 34.3623C166.511 29.9651 168.106 24.5363 169.245 22.3715C169.245 22.3715 210.751 2.01918 263.605 5.43535C358.155 16.4001 405.873 121.642 352.926 147.462C268.928 165.111 235.314 146.015 218.027 133.915Z"
                            stroke="currentColor"
                            strokeWidth="9"
                        />
                        <path
                            d="M460.46 156.831V132.246H392.952V102.019L454.616 15.7704H495.322V100.407H523.735L506.002 132.246H495.322V156.831H460.46ZM431.441 100.407H460.46V60.7083H459.653L431.441 100.407Z"
                            fill="currentColor"
                        />
                    </svg>
                </div>
                <Typography weight="medium" className="mb-12 text-[1.5rem]/[1.875rem]">
                    We couldn’t find the page you were looking for.
                </Typography>
                <Button variant="default" size="default" asChild>
                    <Link href="/">Return Home</Link>
                </Button>
            </div>
        </Layout>
    )
}
