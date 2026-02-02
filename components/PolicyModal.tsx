'use client';

import { X, Shield, RefreshCcw, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';

type PolicyType = 'privacy' | 'refund' | 'terms' | null;

interface PolicyModalProps {
    type: PolicyType;
    onClose: () => void;
}

export default function PolicyModal({ type, onClose }: PolicyModalProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (type) setIsVisible(true);
        else setIsVisible(false);
    }, [type]);

    if (!type) return null;

    const renderContent = () => {
        switch (type) {
            case 'terms':
                return (
                    <div className="space-y-6 text-sm text-white/80 leading-relaxed">
                        <div className="space-y-2">
                            <p className="font-bold">Effective Date: 2026/02/01</p>
                            <p>
                                Welcome to <strong className="text-white">ZhiWei Astrology</strong> (the “Service”), available at this website. The Service provides Zi Wei Dou Shu (“紫微斗數”) inspired destiny chart visualization and written interpretations, including a “Destiny Plate” and optional paid content such as DaXian (Decade Cycles) and LiuNian (Annual Cycles).
                            </p>
                            <p>
                                By accessing or using the Service, you agree to these Terms of Service (“Terms”). If you do not agree, do not use the Service.
                            </p>
                        </div>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">1) Eligibility</h4>
                            <p>You must be at least the age of majority in your jurisdiction to purchase paid content. If you are under the age of majority, you may use the Service only with permission from a parent or legal guardian.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">2) What the Service Does (and Does Not Do)</h4>
                            <p>The Service generates interpretations based on the birth information you provide and traditional/metaphorical frameworks. <strong className="text-white">The Service is for informational and entertainment purposes only.</strong> It is not medical, legal, financial, psychological, or professional advice, and should not be relied upon for decisions of any kind.</p>
                            <p>You acknowledge that:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Outputs may be subjective, generalized, or symbolic.</li>
                                <li>Results depend on the accuracy and completeness of the information you enter.</li>
                                <li>If you select “I don’t know the exact time,” results may be less precise.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">3) User Inputs</h4>
                            <p>You may be asked to input birth data (e.g., date, time, location) to generate your Destiny Plate and interpretations. You are responsible for ensuring you have the right to provide any data you submit.</p>
                            <p>You agree not to submit:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Data that belongs to someone else without permission,</li>
                                <li>Illegal, harmful, or abusive content,</li>
                                <li>Any content that violates applicable laws.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">4) Purchases, Pricing, and Payment Processing</h4>
                            <p>Certain content may require payment (e.g., full DaXian/LiuNian details, PDF download, or email delivery). Prices and offers are shown at checkout and may change at any time.</p>
                            <p>Payments are processed by third-party payment providers (e.g., Lemon Squeezy and/or its payment partners). We do not store your full payment card details. Your purchase may be subject to the payment provider’s terms and privacy policies.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">5) Digital Delivery</h4>
                            <p>Upon successful payment, paid content may be unlocked on-screen, available for download as a PDF, and/or delivered to the email address you provide. Delivery may be automated or may occasionally require manual processing.</p>
                            <p>You are responsible for ensuring the email address you provide is accurate and able to receive messages (including checking spam/junk folders).</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">6) No Refunds (All Sales Final)</h4>
                            <p>All purchases are <strong className="text-white">final and non-refundable</strong> because the Service provides digital content that is delivered immediately and cannot be “returned.” See the Refund Policy page for details and limited exceptions required by law.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">7) Acceptable Use</h4>
                            <p>You agree not to:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Reverse engineer, scrape, or abuse the Service,</li>
                                <li>Circumvent paywalls or access paid content without authorization,</li>
                                <li>Use the Service to harass, defame, or harm others,</li>
                                <li>Upload malware or attempt to disrupt the Service.</li>
                            </ul>
                            <p>We may suspend or block access if we reasonably believe you violated these Terms.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">8) Intellectual Property</h4>
                            <p>All content, design, code, text, visualizations, and branding on the Service are owned by or licensed to Hsiang-Yu Lee and are protected by applicable intellectual property laws.</p>
                            <p>You may download your purchased PDF for personal use. You may not resell, redistribute, or publicly display the content without written permission.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">9) Disclaimers</h4>
                            <p>The Service is provided on an “AS IS” and “AS AVAILABLE” basis. We do not guarantee:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Accuracy, completeness, or fitness for a particular purpose,</li>
                                <li>Uninterrupted service or error-free outputs,</li>
                                <li>That the Service will meet your expectations.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">10) Limitation of Liability</h4>
                            <p>To the maximum extent permitted by law, Hsiang-Yu Lee will not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, or goodwill arising out of your use of the Service.</p>
                            <p>If liability cannot be excluded, our total liability for any claim will be limited to the amount you paid to use the Service in the last 30 days (or USD $10 if you paid nothing), whichever is greater.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">11) Changes to the Service or Terms</h4>
                            <p>We may update the Service or these Terms from time to time. If changes are material, we will update the effective date. Continued use of the Service after changes means you accept the updated Terms.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">12) Contact</h4>
                            <p>Questions about these Terms: <strong className="text-white">xiang0yu@gmail.com</strong></p>
                        </section>
                    </div>
                );

            case 'privacy':
                return (
                    <div className="space-y-6 text-sm text-white/80 leading-relaxed">
                        <div className="space-y-2">
                            <p className="font-bold">Effective Date: 2026/02/01</p>
                            <p>This Privacy Policy explains how <strong className="text-white">ZhiWei Astrology</strong> (“we,” “us,” “our”) handles information when you use the Service at this website.</p>
                        </div>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">1) Our Privacy Approach</h4>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>We <strong className="text-white">do not create user accounts</strong> and <strong className="text-white">do not build personal profiles</strong>.</li>
                                <li>We <strong className="text-white">do not store the birth data you enter</strong> (date/time/location) as a database record.</li>
                                <li>We <strong className="text-white">do not sell or rent personal data</strong>.</li>
                                <li>If you provide an email for delivery, we use it <strong>only</strong> to send your requested report and essential transactional messages.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">2) Information You May Provide</h4>
                            <div className="pl-2 border-l border-white/10 space-y-2">
                                <p><strong className="text-white">A) Birth Input Data (for generating charts)</strong><br />
                                    You may enter birth-related inputs (e.g., date, time, location, “unknown time”). <strong className="text-white">We process this data to generate your Destiny Plate and interpretations. We do not store it after the output is generated.</strong></p>

                                <p><strong className="text-white">B) Email Address (optional / for delivery)</strong><br />
                                    If you choose email delivery, you provide an email address. <strong className="text-white">We use it only to:</strong></p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Send your purchased/selected report or PDF,</li>
                                    <li>Send essential transactional messages (e.g., delivery confirmation).</li>
                                </ul>
                                <p>We do not use your email for advertising unless you explicitly opt in (if such an option is offered).</p>
                            </div>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">3) Technical Data (Minimal)</h4>
                            <p>Like most websites, basic technical information may be processed to keep the Service secure and functional (e.g., device type, browser, approximate region, and basic request metadata). If server logs exist, they are used for security and troubleshooting and are not used to identify you personally.</p>
                            <p>If you want a strict “no logging” approach, configure your hosting to minimize or anonymize logs.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">4) Payments (Handled by Third Parties)</h4>
                            <p>Payments are processed by third-party providers (e.g., Lemon Squeezy and/or payment partners). They may collect and store information needed to process payments (such as billing details and transaction records). We do not store your full card number.</p>
                            <p>Please review the payment provider’s privacy policy for details.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">5) Data Sharing</h4>
                            <p>We only share data in limited situations:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li><strong className="text-white">Payment processing:</strong> with payment providers for checkout and fraud prevention,</li>
                                <li><strong className="text-white">Email delivery:</strong> with an email delivery provider (if used) solely to send your report,</li>
                                <li><strong className="text-white">Legal/security:</strong> if required by law or to protect the Service from abuse.</li>
                            </ul>
                            <p>We do not sell your personal data.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">6) Data Retention</h4>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Birth input data: <strong className="text-white">not stored</strong> after generating output.</li>
                                <li>Email address: may be retained only as needed to deliver your report and maintain minimal transaction support records.</li>
                                <li>Payment records: retained by payment providers as required for legal/tax/compliance.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">7) Your Choices</h4>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Do not enter personal information you do not want processed.</li>
                                <li>You may request deletion of any email record we may have by contacting us.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">8) International Users</h4>
                            <p>We may serve users worldwide. By using the Service, you understand your information may be processed on servers located in different countries depending on hosting and service providers.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">9) Contact</h4>
                            <p>Privacy questions or requests: <strong className="text-white">xiang0yu@gmail.com</strong></p>
                        </section>
                    </div>
                );

            case 'refund':
                return (
                    <div className="space-y-6 text-sm text-white/80 leading-relaxed">
                        <div className="space-y-2">
                            <p className="font-bold">Effective Date: 2026/02/01</p>
                            <p>Because <strong className="text-white">ZhiWei Astrology</strong> provides <strong className="text-white">digital content and instant-access services</strong> (including on-screen results, paywalled interpretations, and downloadable PDFs), <strong className="text-white">all sales are final</strong>.</p>
                        </div>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">1) No Refunds</h4>
                            <p>We do <strong className="text-white">not</strong> offer refunds, returns, or exchanges once:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Paid content is unlocked,</li>
                                <li>A digital report/PDF is generated,</li>
                                <li>A download link is delivered,</li>
                                <li>An email delivery is initiated.</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">2) Exceptions</h4>
                            <p>We may provide a refund only in these cases:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li><strong className="text-white">Duplicate charge</strong> (e.g., you were charged twice for the same order), or</li>
                                <li><strong className="text-white">Payment error</strong> where access/delivery fails and we cannot reasonably fix it, or</li>
                                <li><strong className="text-white">If required by applicable law</strong> in your jurisdiction.</li>
                            </ul>
                            <p>Any exception is at our sole discretion, except where the law mandates otherwise.</p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-white text-base">3) How to Request Support</h4>
                            <p>If you believe you have a qualifying issue, contact us within <strong className="text-white">7 days</strong> of purchase with:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>The email used at checkout,</li>
                                <li>Order/receipt details,</li>
                                <li>A short description of the issue.</li>
                            </ul>
                            <p>Contact: <strong className="text-white">xiang0yu@gmail.com</strong></p>
                        </section>
                    </div>
                );
        }
    };

    const getIcon = () => {
        switch (type) {
            case 'terms': return <FileText className="w-5 h-5 text-primary" />;
            case 'privacy': return <Shield className="w-5 h-5 text-primary" />;
            case 'refund': return <RefreshCcw className="w-5 h-5 text-primary" />;
        }
    };

    const getTitle = () => {
        switch (type) {
            case 'terms': return 'Terms of Service';
            case 'privacy': return 'Privacy Policy';
            case 'refund': return 'Refund Policy';
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="relative bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[85vh] shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-1"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header - Fixed */}
                <div className="p-6 md:p-8 pb-4 border-b border-white/5 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                            {getIcon()}
                        </div>
                        <h3 className="text-xl font-serif text-white tracking-wide">
                            {getTitle()}
                        </h3>
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="p-6 md:p-8 pt-4 overflow-y-auto thin-scrollbar">
                    {renderContent()}
                </div>

                {/* Footer - Fixed */}
                <div className="p-6 pt-4 border-t border-white/5 flex-shrink-0">
                    <button
                        onClick={onClose}
                        className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-white/80 transition-all text-sm font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
