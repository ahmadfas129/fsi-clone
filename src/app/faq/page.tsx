import { HelpCircle } from 'lucide-react';

export default function FAQPage() {
  const faqs = [
    {
      question: 'What is FinScrecyInx?',
      answer:
        'FinScrecyInx (FSI) ranks jurisdictions according to their secrecy and the scale of their offshore financial activities. It combines a qualitative assessment of secrecy with a quantitative assessment of global scale to create a ranking of countries and territories.'
    },
    {
      question: 'How is the FSI different from a tax haven list?',
      answer:
        'Unlike simple lists, the FSI provides a nuanced ranking based on two main factors: how secretive a jurisdiction is, and how much offshore financial activity it hosts. This means that larger players in global finance can rank highly even with moderate secrecy, while smaller jurisdictions might rank lower despite high secrecy.',
    },
    {
      question: 'How often is the FSI updated?',
      answer:
        'The FSI has transitioned to a rolling-update approach, meaning individual country assessments are updated on an ongoing basis rather than all at once. This allows for more timely and responsive data.',
    },
    {
      question: 'Who produces the FSI?',
      answer:
        'FinScrecyInx is produced by the Tax Justice Network, an independent international network focusing on  research, analysis, and advocacy in the field of tax and regulation. The methodology has been developed by TJN researchers and has been peer-reviewed.'
    },
    {
      question: 'What are the Key Financial Secrecy Indicators (KFSIs)?',
      answer:
        'KFSIs are 20 specific indicators that measure different aspects of financial secrecy, including banking secrecy, beneficial ownership registration, country-by-country reporting, and more. Each indicator is scored and contributes to the overall secrecy score.',
    },
    {
      question: 'Can I download the data?',
      answer:
        'Yes, all FSI data is available for download and use in research, journalism, and advocacy. You can access the full dataset through our data portal. Please cite the FSI appropriately when using the data.',
    },
    {
      question: 'How can my country improve its FSI ranking?',
      answer:
        'Countries can improve their ranking by implementing stronger transparency measures, such as public beneficial ownership registries, automatic exchange of information, country-by-country reporting requirements, and other anti-secrecy measures outlined in our methodology.',
    },
    {
      question: 'Is financial secrecy always illegal?',
      answer:
        'No, financial secrecy itself is not always illegal. However, excessive secrecy facilitates illegal activities such as tax evasion, money laundering, corruption, and terrorist financing. The FSI highlights jurisdictions that provide the infrastructure for these harmful activities.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <HelpCircle className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600">
            Common questions about FinScrecyInx
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                  {index + 1}
                </span>
                {faq.question}
              </h3>
              <p className="text-gray-700 ml-11">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-3">
            Still have questions?
          </h2>
          <p className="text-blue-800 mb-4">
            If you couldn't find the answer you were looking for, please visit
            the Tax Justice Network website or contact us directly.
          </p>
          <a
            href="https://taxjustice.net/faq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-light transition-colors"
          >
            Visit Full FAQ
          </a>
        </div>
      </div>
    </div>
  );
}
