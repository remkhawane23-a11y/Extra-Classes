import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const plans = [
  {
    name: 'Basic',
    price: '0',
    description: 'Perfect for students just starting out.',
    features: [
      'Access to free resources',
      'Community forum access',
      'Pay-per-session tutoring',
      'Progress tracking',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '29',
    description: 'Best for serious students seeking growth.',
    features: [
      'Everything in Basic',
      '2 free trial sessions',
      'Priority tutor booking',
      'Exclusive study materials',
      'Monthly progress reports',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Elite',
    price: '99',
    description: 'The ultimate learning experience.',
    features: [
      'Everything in Pro',
      'Unlimited group classes',
      'Dedicated success coach',
      'Parent dashboard access',
      'Certificate of completion',
    ],
    cta: 'Go Elite',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-lg text-slate-600">
            Choose the plan that fits your learning goals. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border-2 transition-all duration-300 ${
                plan.popular
                  ? 'border-primary bg-white shadow-2xl shadow-primary/10 scale-105 z-10'
                  : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-slate-900">${plan.price}</span>
                  <span className="text-slate-500 font-medium">/month</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                    <div className="mt-1 w-5 h-5 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-secondary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/signup"
                className={`w-full py-4 rounded-xl font-bold text-center transition-all flex items-center justify-center gap-2 group ${
                  plan.popular
                    ? 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20'
                    : 'bg-white text-slate-900 border border-slate-200 hover:border-primary hover:text-primary'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
