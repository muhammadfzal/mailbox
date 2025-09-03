'use client'

import Link from 'next/link'
import { Typography } from '@components'

export default function PrivacyPolicyPage() {
    return (
        <div className="flex flex-col items-center gap-5 md:gap-10 px-4 lg:px-8 pt-[1.125rem] pb-[2.875rem] h-[calc(100dvh_-_64px)] overflow-auto">
            <div className="flex flex-col gap-5 items-center text-center">
                <Typography as="h1" variant="headline2" weight="bold" transform="uppercase">
                    Privacy Policy
                </Typography>
            </div>
            <div className="flex flex-col gap-8 bg-background text-foreground rounded-30 p-4 md:p-8">
                <div className="flex flex-col gap-2">
                    <Typography weight={'light'}>
                        {`This privacy notice for G42.ai ("Company," "we," "us," or "our"), describes how and why we might collect, store, use, and/or share ("process") your information when you use our services ("Services"), such as when you:`}
                    </Typography>
                    <Typography weight={'light'} as={'ul'} className="list-disc p-2 pl-4 flex flex-col gap-2">
                        <li>
                            Visit our website at{' '}
                            <Link className="underline" href="https://g42.ai" target="_blank" rel="noopener noreferrer">
                                https://g42.ai
                            </Link>
                        </li>
                        <li>Engage with us in other related ways ― including any sales, marketing, competitions or events</li>
                    </Typography>
                    <Typography weight={'light'}>
                        <Typography as={'span'} weight={'medium'}>
                            Questions or concerns?
                        </Typography>{' '}
                        Reading this privacy notice will help you understand your privacy rights and choices. If you do not agree with our policies and
                        practices, please do not use our Services. If you still have any questions or concerns, please contact us at{' '}
                        <Link className="underline" href="mailto:privacy@g42.ai" target="_blank" rel="noopener noreferrer">
                            privacy@g42.ai
                        </Link>
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        WHAT INFORMATION DO WE COLLECT?
                    </Typography>
                    <Typography weight={'light'}>
                        We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our
                        products and Services through our contact form.
                    </Typography>
                    <Typography weight={'light'}>The personal information we collect may include the following:</Typography>
                    <Typography weight={'light'} as={'ul'} className="list-disc p-2 pl-4 flex flex-col gap-2">
                        <li>Full Name</li>
                        <li>Email address</li>
                        <li>Phone Number</li>
                        <li>Job Title</li>
                        <li>Country</li>
                        <li>Social Media Account</li>
                    </Typography>
                    <Typography weight={'light'}>
                        <Typography as={'span'} weight={'medium'}>
                            Sensitive Information.
                        </Typography>
                        We do not process sensitive information.
                    </Typography>
                    <Typography weight={'light'}>
                        All personal information that you provide to us must be true, complete, and accurate, and you must notify us of any changes to such
                        personal information.
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        HOW DO WE PROCESS YOUR INFORMATION?
                    </Typography>
                    <Typography weight={'light'}>
                        We process your information to be able to contact you after you have shown an interest in our services by contacting us through the
                        webform on our website, entering into a competition, taking part in a survey or interacting with us at any of our events. We may also
                        use your information for security and fraud prevention, and to comply with law.
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
                    </Typography>
                    <Typography weight={'light'}>
                        We may share your personal data with other Group companies, contractors, consultants and service providers who require the data to
                        assist us in providing services to you including parties that provide products or services to us or on our behalf and parties that
                        collaborate with us to provide services to you. When we share personal data with these parties, we typically require that they use or
                        disclose that personal data only as instructed by us and in a manner consistent with this Privacy Notice. We also enter into contracts
                        with these parties to make sure they respect the confidentiality of your personal data and have appropriate data security measures in
                        place.
                    </Typography>
                    <Typography weight={'light'}>
                        We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing,
                        or acquisition of all or a portion of our business to another company.
                    </Typography>
                    <Typography weight={'light'}>
                        We may disclose any data about you when, in our opinion, such disclosure is necessary to prevent fraud or to comply with any statute,
                        law, rule or regulation of any government authority or any order of any court of competent jurisdiction.
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        WHERE DO WE STORE YOUR PERSONAL INFORMATION
                    </Typography>
                    <Typography weight={'light'}>
                        The personal information that we collect from you will be stored in UAE, although it could be transferred to any Company within the
                        Group, regardless of geographic location, in the process of our business operations. We will take all steps that are reasonably
                        necessary to ensure that your personal information is treated securely and in accordance with this policy and applicable data protection
                        laws.
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        4. HOW LONG DO WE KEEP YOUR INFORMATION?
                    </Typography>
                    <Typography weight={'light'}>
                        Your personal information is stored by us and/or our Service Providers, strictly to the extent necessary for the performance of our
                        obligations and strictly for the time necessary to achieve the purposes for which the information is collected, in accordance with
                        applicable data protection laws. When we no longer need to use your information, we will remove it from our systems and records and/or
                        take steps to properly anonymise it so that you can no longer be identified from it (unless we need to keep your information to comply
                        with legal or regulatory obligations to which we are subject).
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        HOW DO WE KEEP YOUR INFORMATION SAFE?
                    </Typography>
                    <Typography weight={'light'}>
                        We have implemented appropriate and reasonable technical and organizational security measures designed to protect the security of any
                        personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over
                        the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers,
                        cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or
                        modify your information. Although we will do our best to protect your personal information, transmission of personal information to and
                        from our Services is at your own risk. You should only access the Services within a secure environment.
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        DO WE COLLECT INFORMATION FROM MINORS?
                    </Typography>
                    <Typography weight={'light'}>
                        We do not knowingly solicit data from or market to children under 18 years of age. By using the Services, you represent that you are at
                        least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent’s use of the Services. If we learn
                        that personal information from users less than 18 years of age has been collected, we will take reasonable measures to promptly delete
                        such data from our records. If you become aware of any data we may have collected from children under age 18, please contact us at{' '}
                        <Link className="underline" href="mailto:privacy@g42.ai" target="_blank" rel="noopener noreferrer">
                            privacy@g42.ai
                        </Link>
                        .
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        WHAT ARE YOUR PRIVACY RIGHTS?
                    </Typography>
                    <Typography weight={'light'}>You may review, change, or ask us to delete your information at any time.</Typography>
                    <Typography weight={'light'}>
                        If you would at any time like to review or change your personal information in our custody, you can:
                    </Typography>
                    <Typography weight={'light'} as={'ul'} className="list-disc p-2 pl-4 flex flex-col gap-2">
                        <li>Contact us using the contact information provided in this policy.</li>
                        <li>
                            Complete a Data Subject Request Form{' '}
                            <Link
                                className="underline"
                                href="https://privacy.g42.ai/webform/0d2bd98c-aaa3-4c3a-b47b-bab99f32834c/24ec19e9-b545-4ab2-98a9-f144bdb353ea"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                here
                            </Link>
                        </li>
                    </Typography>
                    <Typography weight={'light'}>
                        Upon your request to delete your information, we will deactivate or delete your information from our active databases. However, we may
                        retain some information in our files to prevent fraud, troubleshoot problems, assist with any investigations, enforce our legal terms
                        and/or comply with applicable legal requirements.
                    </Typography>
                    <Typography weight={'light'}>
                        If you have questions or comments about your privacy rights, you may email us at{' '}
                        <Link className="underline" href="mailto:privacy@g42.ai" target="_blank" rel="noopener noreferrer">
                            privacy@g42.ai
                        </Link>
                    </Typography>
                </div>
                <div className="flex flex-col gap-2">
                    <Typography transform={'uppercase'} weight={'bold'}>
                        HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
                    </Typography>
                    <Typography weight={'light'}>
                        If you have questions or comments about this notice, you may email us at{' '}
                        <Link className="underline" href="mailto:privacy@g42.ai" target="_blank" rel="noopener noreferrer">
                            privacy@g42.ai
                        </Link>
                    </Typography>
                </div>
            </div>
        </div>
    )
}
