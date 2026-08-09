import React from 'react';

const SetupGuide = () => {
  const steps = [
    {
      id: 1,
      title: "Create a Meta Developer Account",
      link: "developers.facebook.com",
      linkUrl: "https://developers.facebook.com",
      breadcrumbs: "developers.facebook.com › Register / Log in",
      items: [
        "Open developers.facebook.com and sign in with your Facebook account (or create one).",
        "Accept the Meta Developer Terms when prompted.",
        "Verify your account with a phone number if asked."
      ],
      note: "You need a Facebook account to use the Meta Developer platform. A personal account is fine — you do not need a business account just for this step."
    },
    {
      id: 2,
      title: "Create a Meta App",
      link: "My Apps",
      linkUrl: "https://developers.facebook.com",
      breadcrumbs: "developers.facebook.com › My Apps › Create App",
      items: [
        "Click the green Create App button.",
        "Under \"What do you want your app to do?\", choose Other, then click Next.",
        "Select app type Business, then click Next.",
        "Enter an App Name (e.g. \"My WhatsApp Platform\") and a contact email.",
        "If you have a Business Portfolio, attach it. Otherwise you can skip this for now.",
        "Click Create App. You'll land on the App Dashboard."
      ]
    },
    {
      id: 3,
      title: "Add the WhatsApp Product to Your App",
      breadcrumbs: "App Dashboard › Add Products › WhatsApp › Set up",
      items: [
        "On the App Dashboard, scroll down to find the Add Products to Your App section.",
        "Find WhatsApp and click Set up.",
        "Accept the WhatsApp Business Terms of Service if prompted.",
        "You'll be redirected to the WhatsApp section in the left sidebar. Click API Setup."
      ],
      note: "After adding WhatsApp, a test phone number is provided by Meta for free. You can use it to test sending messages before adding your real number."
    },
    {
      id: 4,
      title: "Get Your Phone Number ID",
      breadcrumbs: "App Dashboard › WhatsApp › API Setup",
      items: [
        "Go to WhatsApp → API Setup in the left sidebar.",
        "Under the Send and receive messages section, find the From dropdown.",
        "Select your phone number from the dropdown (or the test number if you haven't added a real one yet).",
        "The Phone Number ID is displayed just below the dropdown — it's a long numeric string like 123456789012345.",
        "Copy it and paste it into the Phone Number ID field in the Add Number popup."
      ],
      note: "Phone Number ID is different from your actual phone number. It's a Meta-assigned ID, not the digits of the phone number itself."
    },
    {
      id: 5,
      title: "Get Your WhatsApp Business Account ID (WABA ID)",
      breadcrumbs: "App Dashboard › WhatsApp › API Setup",
      items: [
        "Still on the WhatsApp → API Setup page, look below the phone number section.",
        "Find the WhatsApp Business Account ID — it looks like 987654321098765.",
        "Copy it and paste it into the WABA ID field in the Add Number popup."
      ],
      note: "Alternatively: go to Business Settings (business.facebook.com) → Accounts → WhatsApp Accounts → select your account. The ID appears in the URL and in the account info panel."
    },
    {
      id: 6,
      title: "Generate a Permanent Access Token",
      link: "Business Settings",
      linkUrl: "https://business.facebook.com",
      breadcrumbs: "business.facebook.com › Settings › Users › System Users",
      items: [
        "Go to business.facebook.com → click the Settings gear icon (bottom-left).",
        "In the left panel go to Users → System Users.",
        "Click Add — give it a name (e.g. \"WhatsApp Bot\") and set the role to Admin.",
        "Click Add Assets → select WhatsApp Accounts → find your WABA → enable Manage WhatsApp Business → click Save.",
        "Click Generate New Token → select your app from the dropdown.",
        "Enable these two permissions: whatsapp_business_messaging, whatsapp_business_management",
        "Click Generate Token."
      ],
      note: "The token is shown only once. Copy it immediately and paste it into the Access Token field in the Add Number popup. If you lose it, you must generate a new one."
    },
    {
      id: 7,
      title: "Configure the Webhook",
      breadcrumbs: "App Dashboard › WhatsApp › Configuration › Webhook",
      items: [
        "In your App Dashboard, go to WhatsApp → Configuration.",
        "In the Webhook section, click Edit.",
        "Set Callback URL to: https://dobxbjkwzrwxdlohyriy.supabase.co/functions/v1/whatsapp-webhook",
        "Set Verify Token to the token shown in the Add Number popup (auto-generated for each number).",
        "Click Verify and Save. Meta will call your webhook URL to confirm it responds correctly.",
        "After saving, find Webhook Fields → locate messages → click Subscribe."
      ],
      note: "The Callback URL must be publicly accessible. It points to your Supabase edge function which is already live once you've run npm run deploy. Localhost URLs will not work."
    }
  ];

  

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* Main Content Content */}
      <main className="flex-1 w-full px-8 py-10 ml-4">
        <header className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900">WhatsApp Business API Setup</h2>
          <p className="text-gray-500 mt-2">Follow these steps to connect your WhatsApp number to this platform. Takes about 15 minutes.</p>
        </header>

        {/* Steps Journey */}
        <div className="relative border-l border-gray-200 ml-4 space-y-12">
          {steps.map((step) => (
            <div key={step.id} className="relative pl-8">
              {/* Step Circle */}
              <span className="absolute -left-4 top-0 flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full font-bold text-sm shadow-sm">
                {step.id}
              </span>
              
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-baseline justify-between flex-wrap gap-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                  {step.link && (
                    <a href={step.linkUrl} target="_blank" rel="noreferrer" className="text-sm text-emerald-600 hover:underline flex items-center gap-1">
                      {step.link} ↗
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-400 mb-4 font-mono bg-gray-50 inline-block px-2 py-0.5 rounded">
                  {step.breadcrumbs}
                </p>

                <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                  {step.items.map((item, idx) => (
                    <li key={idx} className="leading-relaxed pl-1">{item}</li>
                  ))}
                </ol>

                {step.note && (
                  <div className="mt-4 p-3.5 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg text-xs text-blue-800 leading-relaxed">
                    <span className="font-semibold block mb-0.5">Note:</span>
                    {step.note}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Setup Finish Alert */}
        <section className="mt-12 p-6 bg-emerald-50 border border-emerald-200 rounded-xl">
          <h3 className="text-lg font-bold text-emerald-900 mb-2">You're all set</h3>
          <p className="text-sm text-emerald-800 leading-relaxed">
            Go back to <span className="font-semibold">WhatsApp Numbers</span> in the sidebar, click <span className="font-semibold">Add number</span>, and fill in all the values you copied above. Click <span className="font-semibold">Add number</span> to save.
          </p>
          <p className="text-sm text-emerald-800 mt-2 leading-relaxed">
            Once saved, go to the <span className="font-semibold">Inbox</span> to start sending messages. Send a template first if no conversation has started within the last 24 hours.
          </p>
        </section>

        <hr className="my-12 border-gray-200" />

       
        {/* Footer Support */}
        <footer className="mt-10 text-center text-sm text-gray-500">
          <p>
            Still stuck? Check the official Meta documentation at{' '}
            <a href="https://developers.facebook.com/docs/whatsapp/cloud-api" className="text-emerald-600 hover:underline">
              developers.facebook.com/docs/whatsapp/cloud-api
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
};

export default SetupGuide;