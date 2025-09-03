'use client'

import Link from 'next/link'
import { Typography } from '@components'

export default function TermsPage() {
    return (
        <div className="flex flex-col items-center gap-5 md:gap-10 px-4 lg:px-8 pt-[1.125rem] pb-[2.875rem] h-[calc(100dvh_-_64px)] overflow-auto">
            <div className="flex flex-col gap-5 items-center text-center">
                <Typography as="h1" variant="headline2" weight="bold" transform="uppercase">
                    Terms and Conditions
                </Typography>
            </div>
            <div className="flex flex-col gap-8 bg-background text-foreground rounded-30 p-4 md:p-8">
                <div className="flex flex-col gap-2">
                    <Typography weight={'light'}>
                        {`Please read these terms and conditions for the G42 Helmetverse AI Helmet Design Competition (“Competition”) prior to participating (the “Competition Terms”). By entering the Competition, you agree to be bound by these Competition Terms (and any amendments thereof) and represent and warrant that all eligibility requirements set out herein are satisfied.`}
                    </Typography>
                    <Typography weight={'light'}>
                        {`This Competition is organised by CSM Sports and Entertainment Company Middle East FZ-LLC (“CSM”) on behalf of G FORTY TWO GENERAL TRADING LLC (“G42”), in conjunction with MET (“MET”) and UAE Team Emirates-XRG (“UTE-XRG”).`}
                    </Typography>
                    <Typography weight={'light'}>
                        {`CSM is responsible for managing the Competition, but the selection of winners shall be the sole responsibility of G42, MET, and UTE-XRG.`}
                    </Typography>
                    <Typography weight={'light'}>
                        {`The Competition Platform (“Competition Platform”) is developed, supplied, and operated by MUSAVIR (on behalf of G42) (“MUSAVIR”). MUSAVIR is responsible for the design, technical implementation, and ongoing operation of the ai creator platform located at `}
                        <Link className="underline" href="https://helmetverse.ai/" target="_blank" rel="noopener noreferrer">
                            helmetverse.ai
                        </Link>
                        .
                    </Typography>
                    <Typography weight={'light'}>{`Any queries relating to the Competition shall be directed to CSM at: [INSERT EMAIL]`}</Typography>
                </div>
                <Typography weight={'bold'} as={'ul'} className="list-decimal flex flex-col gap-8">
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            1. Competition Period
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>The Competition will be conducted on the Competition Platform available at helmetverse.ai only.</li>
                            <li>
                                The Competition will be conducted in the following phases in accordance with Greenwich Mean Time (GMT):
                                <Typography weight={'light'} as={'ul'} className="list-[lower-alpha] p-2 ml-4 flex flex-col gap-2">
                                    <li>
                                        <Typography as={'span'} weight={'medium'}>
                                            Entry Phase:
                                        </Typography>{' '}
                                        12:00, 7 July 2025 to 23:59, 15 September 2025.
                                    </li>
                                    <li>
                                        <Typography as={'span'} weight={'medium'}>
                                            Judges’ Shortlist Phase:
                                        </Typography>{' '}
                                        September 2025 (exact dates TBC).
                                    </li>
                                    <li>
                                        <Typography as={'span'} weight={'medium'}>
                                            Winner Selection/Notification Phase:
                                        </Typography>{' '}
                                        October 2025 (exact dates TBC).
                                    </li>
                                </Typography>
                            </li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            2. Eligibility
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                Entry nominations to the Competition are open to individuals who are eighteen (18) years of age or older as of 7 July 2025 and
                                residing in any country (each, a “Participant”). A breach of this age requirement will result in automatic disqualification.
                            </li>
                            <li>
                                Directors, oﬀicers, employees, and committee members of G42, CSM, MET, MUSAVIR and UTE-XRG, their agents, external service
                                providers related to this Competition, and their immediate families, or any organisation in which any of the foregoing have a
                                material interest, are not eligible to participate.
                            </li>
                            <li>
                                The Competition is open to Participants residing in countries where participation in prize competitions of this nature does not
                                breach local laws.
                            </li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            3. Entry Mechanism
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                To enter the Competition, Participants must:
                                <Typography weight={'light'} as={'ul'} className="list-[lower-alpha] p-2 ml-4 flex flex-col gap-2">
                                    <li>Create an account on the oﬀicial Competition Platform at helmetverse.ai.</li>
                                    <li>Use the AI creator tool provided on the Competition Platform to generate and submit their helmet design (“Design”).</li>
                                    <li>Click “Confirm & Enter” after submitting their Design to formally enter the Competition.</li>
                                </Typography>
                            </li>
                            <li>
                                Participants may submit multiple Designs, but CSM reserves the right to disqualify Participants who submit multiple accounts or
                                engage in fraudulent activity.
                            </li>
                            <li>
                                Submitted Designs must be original, created by the registered account holder using the provided AI creator tool, and must not
                                have won awards in other competitions.
                            </li>
                            <li>Designs must be submitted before the Competition deadline of 23:59 GMT, 15 September 2025.</li>
                            <li>Designs that do not meet the moderation criteria, including those deemed indecent or offensive, will be declined.</li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            4. Principal Rules and Competition Mechanics
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                Designs must comply with the Union Cycliste Internationale (UCI) rules and regulations for team kit and helmets (“UCI Team Kit”)
                                to be eligible for the Grand Prize, as they may be used by UTE-XRG at the UAE Tour 2026. The Promoter may, at its discretion,
                                modify Designs to meet UCI Team Kit requirements and UTE-XRG brand guidelines.
                            </li>
                            <li>
                                CSM, MET, MUSAVIR, UTE-XRG, and G42 accept no liability for Entries not successfully completed due to technical faults (e.g.,
                                technical malfunction, computer hardware/software failure, network issues). No responsibility is accepted for incomplete
                                Entries.
                            </li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            5. Winner Selection Process
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                A live voting feature on the Competition Platform will allow users to vote on a randomly selected set of Designs. This voting
                                will contribute to shortlisting.
                            </li>
                            <li>The top 10 Designs from public voting will be shortlisted and showcased at a G42 Gallery event in Abu Dhabi in October 2025</li>
                            <li>
                                A panel of judges (“Judges”), comprising representatives from G42, MET, and UTE-XRG, will privately review and vote to select
                                the overall winner from the top 10 Designs.
                            </li>
                            <li>The Grand Prize Winner will be announced live at the G42 Gallery event in October 2025.</li>
                            <li>The Judges’ decisions are final and binding on all Participants.</li>
                            <li>
                                CSM will contact shortlisted Participants using the contact information provided on the Competition Platform. If no response is
                                received within forty-eight (48) hours, the Participant may forfeit eligibility, and CSM may select an alternate Design or
                                proceed with fewer shortlisted Designs.
                            </li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            6. Prizes
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                Grand Prize Winner (x1):
                                <Typography weight={'light'} as={'ul'} className="list-[lower-alpha] p-2 ml-4 flex flex-col gap-2">
                                    <li>The winning AI helmet Design will be brought to life and worn by UTE-XRG at the UAE Tour 2026.</li>
                                    <li>A signed, AI-designed helmet delivered to the Winner’s home.</li>
                                    <li>A VIP travel package for two to attend the UAE Tour 2026 (including flights, accommodation, and race access).</li>
                                    <li>An exclusive signed UTE-XRG jersey.</li>
                                </Typography>
                            </li>
                            <li>
                                Finalists Prizes (Top 10):
                                <Typography weight={'light'} as={'ul'} className="list-[lower-alpha] p-2 ml-4 flex flex-col gap-2">
                                    <li>Designs featured at the Helmetverse Gallery in Abu Dhabi.</li>
                                    <li>Signed UTE-XRG merchandise.</li>
                                </Typography>
                            </li>
                            <li>Bonus: All valid Entries are entered into a random draw to win oﬀicial UTE-XRG merchandise.</li>
                            <li>Receipt of Prizes is subject to Winners accepting the prize terms and conditions, which will be notified separately.</li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            7. Personal Data
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                G42 and MUSAVIR may share Participants’ personal data with aﬀiliates of G42, MET, MUSAVIR, UTE-XRG, or other third parties for
                                administrative or business purposes, in compliance with applicable Personal Data Protection legislation.
                            </li>
                            <li>
                                By participating, Participants consent to the collection, use, disclosure, transfer, and processing of personal data for
                                Competition administration and Winner selection, in accordance with CSM’s privacy policy (csm.com/privacy-policy) and G42’s
                                terms of service [INSERT LINK].
                            </li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            8. General Conditions
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                By entering the Competition, Participants agree to be bound by these Competition Terms and CSM’s decisions, which are final and
                                binding.
                            </li>
                            <li>
                                Participants warrant that they have all necessary rights, permissions, and consents to grant CSM, MET, MUSAVIR, UTE-XRG, and G42
                                the rights to use submitted Designs and personal data for Competition purposes.
                            </li>
                            <li>
                                CSM, MET, MUSAVIR, UTE-XRG, and G42 are not liable for claims, injuries, losses, or damages resulting from participation, Prize
                                use, or technical issues affecting Entry submission.
                            </li>
                            <li>Prizes are awarded “as is” without warranty of any kind, express or implied.</li>
                            <li>
                                In the event of circumstances beyond CSM’s control (e.g., viruses, acts of God, war, or technical issues), CSM may modify,
                                cancel, or suspend the Competition and select Winners by an equitable method.
                            </li>
                            <li>CSM is not responsible for typographical errors, unaccepted Prizes, or failure to deliver Winner notifications.</li>
                            <li>
                                CSM and each of their group companies, agencies and contractors shall not be liable for any problems or technical malfunction of
                                any computer on-line systems, servers, or providers, computer equipment or software, failure of any email or Entry to be
                                received on account of technical problems or traffic congestion on the internet, or at any website, including any injury to or
                                resulting from participation or downloading of any materials in the Competition.
                            </li>
                            <li>
                                CSM and each of their group companies, agencies and contractors shall not be liable for any indirect or consequential losses.
                            </li>
                            <li>CSM may disqualify Participants for tampering, violating terms, or engaging in unsportsmanlike conduct.</li>
                            <li>
                                Any attempt by any individual to damage the application or undermine the legitimate operations of this Competition or the
                                application is a violation of these Competition Terms as well as criminal and civil laws, and should CSM believe or become aware
                                that such an attempt has been, is being, or will be made, it has the right to seek remedies and damages from any responsible
                                individuals to the fullest extent permitted by law, including without limitation criminal prosecution.
                            </li>
                            <li>
                                This Competition is governed in accordance with the laws of England and Wales. All disputes, claims and causes of action at law
                                or in equity (individually, “Claim”) arising out of or relating to this Competition, the meaning or interpretation of the Rules
                                or any prize awarded shall be resolved by applying the laws of England and Wales, without regard to conflict of laws provisions
                                therein, and shall be solely and exclusively brought in the state or federal courts within England and Wales.
                            </li>
                            <li>
                                All claims shall be resolved individually, without resort to any form of class action and all claims, judgments and awards shall
                                be limited to actual out-of-pocket costs incurred, but in no event include attorneys’ fees, and under no circumstances will any
                                participant be permitted to obtain awards for, and hereby waives all rights to claim, punitive, incidental, special,
                                consequential damages and any other damages, other than for actual out-of-pocket expenses and waives all rights to have damages
                                multiplied or otherwise increased.
                            </li>
                            <li>
                                CSM has the right to modify Prize award procedures at its sole discretion and shall not be responsible for the cancellation,
                                postponement, or unavailability of any Prize, and if such occurs, the Prize may be substituted with an alternate prize (as
                                determined by CSM in its sole discretion).
                            </li>
                            <li>
                                CSM reserves the right at any time in its absolute discretion and without prior notice to: (a) to cancel, modify, suspend or
                                delay the Competition; (b) to make changes to these Competition Terms, whereupon all Participants be bound by the terms and
                                conditions as varied by CSM; and/or (c) to substitute, withdraw or cancel any Prize without disclosing any reason thereof and
                                without any payment or compensation whatsoever.
                            </li>
                            <li>
                                CSM is not responsible for any changes to any function that may interfere with the Competition or your ability to timely
                                participate in the same.
                            </li>
                            <li>
                                These Competition Terms have been prepared in the English language, which language shall govern the interpretation and
                                construction of these Competition Terms. Any translation of these Competition Terms shall be for reference purposes only, and
                                the English language version shall always prevail in the case of any inconsistencies between the English language version and
                                any translations thereof.
                            </li>
                            <li>G42 is not responsible for any failure of delivery of Winner notification.</li>
                        </Typography>
                    </li>
                    <li className="flex flex-col gap-2">
                        <Typography as={'span'} transform={'uppercase'} weight={'bold'}>
                            9. Intellectual Property
                        </Typography>
                        <Typography weight={'light'} as={'ul'} className="list-decimal p-2 ml-6 flex flex-col gap-2">
                            <li>
                                By submitting a Design, Participants grant CSM, G42, MET, MUSAVIR and UTE-XRG a non-exclusive, worldwide, royalty-free license
                                to use, reproduce, modify, and display the Design for Competition- related purposes, including promotion and Winner selection.
                            </li>
                            <li>
                                The Promoter may modify Designs to comply with UCI Team Kit requirements and UTE-XRG brand guidelines, ensuring eligibility for
                                the Grand Prize.
                            </li>
                        </Typography>
                    </li>
                </Typography>
            </div>
        </div>
    )
}
