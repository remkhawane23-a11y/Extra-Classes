import Pricing from '@/components/Pricing';
import { Check, HelpCircle } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <Pricing />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Everything you need to know about our pricing and plans.</p>
        </div>

        <div className="space-y-6">
          {[
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Yes, you can cancel your subscription at any time from your account settings. You will continue to have access until the end of your billing period.'
            },
            {
              q: 'Is there a free trial available?',
              a: 'We offer a 7-day free trial for our Pro plan, which includes 2 free trial sessions with selected tutors.'
            },
            {
              q: 'How do I pay for individual sessions?',
              a: 'For sessions not included in your plan, you can pay per session using our secure checkout system. We support all major credit cards and digital wallets.'
            },
            {
              q: 'Are there any hidden fees?',
              a: 'No, the price you see is the price you pay. We do not charge any additional booking or service fees.'
            }
          ].map((faq, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
