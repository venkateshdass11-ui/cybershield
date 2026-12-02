/* ==========================================================================
   CyberShield Launch Content (JSON-structured data, Section 12)
   ========================================================================== */

window.CYBERSHIELD_DATA = {
  topics: [
    { id: 'passwords', name: 'Passwords and accounts', short: 'Passwords' },
    { id: 'scams', name: 'Scams and phishing', short: 'Scams' },
    { id: 'privacy', name: 'Social media privacy', short: 'Privacy' },
    { id: 'bullying', name: 'Cyberbullying awareness', short: 'Cyberbullying' },
    { id: 'identity', name: 'Digital identity', short: 'Digital identity' }
  ],

  scenarios: [
    // 1. Passwords and accounts (3)
    {
      id: 'sc-1',
      topic: 'passwords',
      title: 'A gaming friend asks for your password',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Never share your password, even with close friends. Real friends will not ask for your login.',
      steps: [
        {
          text: 'Your online gaming friend messages you: "Hey, my account is glitched. Can I borrow your login for 10 minutes to claim the new skin for you?"',
          choices: [
            { text: 'Send them your password since you play together every day.', rating: 'risky', feedback: 'Even if you trust them, sharing passwords breaks game rules and puts your account, email, and linked items at risk.', tip: 'Keep your password private at all times.' },
            { text: 'Say no politely and offer to help them troubleshoot their own account.', rating: 'safe', feedback: 'Great choice! You protected your account without being rude.', tip: 'Use two-factor authentication (2FA) so nobody can log in without your code.' },
            { text: 'Give them your password, then change it tomorrow.', rating: 'partly', feedback: 'In 10 minutes someone can change your recovery email, lock you out, or message others as you.', tip: 'Never share a password, even temporarily.' }
          ]
        },
        {
          text: 'They reply: "Come on, I thought we were friends! Don\'t you trust me?"',
          choices: [
            { text: 'Stand firm: "I like playing with you, but I never share my passwords with anyone."', rating: 'safe', feedback: 'Setting clear boundaries is smart. Real friends respect your safety.', tip: 'If someone pressures you for a password, it is a red flag.' },
            { text: 'Feel guilty and send a screenshot of your login details.', rating: 'risky', feedback: 'Screenshots can be saved and shared anywhere.', tip: 'Never let guilt push you into an unsafe decision.' }
          ]
        },
        {
          text: 'Later, you notice a login attempt from another city. What should you do?',
          choices: [
            { text: 'Change your password immediately and turn on 2FA.', rating: 'safe', feedback: 'Fast action locks out intruders and secures your account.', tip: 'Use a unique passphrase of 12+ characters.' },
            { text: 'Ignore it since nothing was stolen yet.', rating: 'risky', feedback: 'Attackers often test a password before coming back later.', tip: 'Always act on unexpected login alerts.' }
          ]
        }
      ]
    },
    {
      id: 'sc-2',
      topic: 'passwords',
      title: 'Same password everywhere',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Use a different password for every important account so one leak cannot unlock everything.',
      steps: [
        {
          text: 'You are signing up for a new homework app. It is tempting to use the same password you use for your email and Instagram.',
          choices: [
            { text: 'Use a brand-new passphrase just for this app.', rating: 'safe', feedback: 'If this app ever has a data breach, your email and social accounts stay safe.', tip: 'Combine 3–4 random words for an easy-to-remember passphrase.' },
            { text: 'Use your main password—it is easier to remember.', rating: 'risky', feedback: 'Hackers use leaked passwords from one site to break into email and social accounts.', tip: 'Never reuse your email password anywhere else.' }
          ]
        },
        {
          text: 'How can you remember different passwords without writing them on a sticky note?',
          choices: [
            { text: 'Use a trusted password manager or your device\'s built-in keychain.', rating: 'safe', feedback: 'Password managers store strong, unique passwords securely.', tip: 'Protect your password manager with one strong master passphrase.' },
            { text: 'Save them in a public notes app without a lock.', rating: 'partly', feedback: 'Anyone who borrows your unlocked phone could read them.', tip: 'Keep passwords in an encrypted password manager.' }
          ]
        },
        {
          text: 'You get an email saying a small quiz site you joined last year had a data breach.',
          choices: [
            { text: 'Check if you reused that password anywhere else and change it everywhere it was used.', rating: 'safe', feedback: 'Quickly rotating reused passwords stops credential-stuffing attacks.', tip: 'Enable 2FA on your email first—it is the key to all other accounts.' },
            { text: 'Delete the email and do nothing.', rating: 'risky', feedback: 'Leaked passwords are often sold or shared online.', tip: 'Always change breached passwords.' }
          ]
        }
      ]
    },
    {
      id: 'sc-3',
      topic: 'passwords',
      title: 'Login alert from a new device',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Never approve a 2FA prompt you did not trigger. Change your password right away.',
      steps: [
        {
          text: 'While studying, your phone pops up a 2FA notification: "Approve login from Chrome on Windows in another city?"',
          choices: [
            { text: 'Tap "Deny" or "It wasn\'t me" immediately.', rating: 'safe', feedback: 'Denying blocks the intruder from getting in.', tip: 'Never tap Approve just to make a notification go away.' },
            { text: 'Tap "Approve" because maybe it is just your school computer.', rating: 'risky', feedback: 'If you are not logging in right now, someone else has your password.', tip: 'Only approve prompts you personally started.' }
          ]
        },
        {
          text: 'What is your next step after denying the login?',
          choices: [
            { text: 'Change your password and check "Logged-in devices" to sign out unknown sessions.', rating: 'safe', feedback: 'Since they triggered 2FA, they already know your old password. Changing it locks them out.', tip: 'Review connected apps and active sessions.' },
            { text: 'Wait to see if they try again.', rating: 'risky', feedback: 'They already have your password and may keep trying.', tip: 'Change your password immediately.' }
          ]
        },
        {
          text: 'A message arrives claiming to be "Support" asking for the 6-digit code sent to your phone.',
          choices: [
            { text: 'Never share the 6-digit code with anyone.', rating: 'safe', feedback: 'Real support teams never ask for your 2FA code.', tip: 'Your 2FA code is for your eyes only.' },
            { text: 'Send the code so they can "verify" your account.', rating: 'risky', feedback: 'Giving away the code hands over your account.', tip: 'Block and report accounts that ask for verification codes.' }
          ]
        }
      ]
    },

    // 2. Scams and phishing (3)
    {
      id: 'sc-4',
      topic: 'scams',
      title: "'You won a free iPhone'",
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'If a prize sounds too good to be true and asks for fees or personal details, it is a scam.',
      steps: [
        {
          text: 'You get a pop-up: "Congratulations! You are our 1,000,000th visitor. Claim your free iPhone 16 now! Offer expires in 02:00."',
          choices: [
            { text: 'Close the tab immediately without clicking.', rating: 'safe', feedback: 'Fake countdowns create panic so you click without thinking.', tip: 'Legitimate giveaways do not use urgent 2-minute timers.' },
            { text: 'Click "Claim" just to see if it is real.', rating: 'risky', feedback: 'Clicking can lead to phishing forms or unwanted downloads.', tip: 'Close suspicious pop-ups right away.' }
          ]
        },
        {
          text: 'The page asks for your home address and ₹99 "delivery fee" via UPI.',
          choices: [
            { text: 'Leave the site—real prizes never ask you to pay a fee.', rating: 'safe', feedback: 'Scammers collect small fees and personal data from thousands of people.', tip: 'Never pay to claim a prize.' },
            { text: 'Pay ₹99 because it is a small amount.', rating: 'risky', feedback: 'You lose the money and give scammers your address and phone number.', tip: 'Protect your personal and payment details.' }
          ]
        },
        {
          text: 'Your friend says they got the same link and asks if it is real.',
          choices: [
            { text: 'Warn them it is a scam and tell them not to click or share it.', rating: 'safe', feedback: 'Helping friends spot scams keeps your whole group safer.', tip: 'Report scam links on the platform.' }
          ]
        }
      ]
    },
    {
      id: 'sc-5',
      topic: 'scams',
      title: 'Fake exam result or scholarship link',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Always check the official school or board website directly instead of clicking links in forwarded messages.',
      steps: [
        {
          text: 'A forwarded message in a group chat says: "Board Exam Results OUT! Check your marks here: http://cbse-results-fast.xyz/login"',
          choices: [
            { text: 'Do not click. Open your browser and go to the official board or school website.', rating: 'safe', feedback: 'Official Indian exam boards use .gov.in or .nic.in domains, not .xyz.', tip: 'Always type or bookmark official websites.' },
            { text: 'Click the link and enter your roll number and date of birth.', rating: 'risky', feedback: 'Fake result sites harvest student details for identity theft and spam.', tip: 'Check the web address carefully before entering any details.' }
          ]
        },
        {
          text: 'Another message offers a "₹10,000 Student Scholarship" if you fill a form and share it with 10 friends.',
          choices: [
            { text: 'Recognise it as a chain scam and do not forward it.', rating: 'safe', feedback: 'Real scholarships never require forwarding to 10 friends.', tip: 'Verify scholarships with your school office.' },
            { text: 'Forward it to 10 friends just in case.', rating: 'risky', feedback: 'Forwarding spreads the scam to classmates.', tip: 'Break the chain—verify before sharing.' }
          ]
        }
      ]
    },
    {
      id: 'sc-6',
      topic: 'scams',
      title: 'Payment request from a stranger',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Never enter your UPI PIN to receive money. You only enter a PIN when sending money.',
      steps: [
        {
          text: 'You listed an old cycle for sale online. A buyer says: "I will pay you ₹3,000 now. Just scan this QR code and enter your UPI PIN to receive the money."',
          choices: [
            { text: 'Refuse—you never need a UPI PIN or QR scan to receive money.', rating: 'safe', feedback: 'Scanning a collect QR and entering your PIN actually sends money out of your account!', tip: 'PIN = Paying out. Never enter a PIN to receive.' },
            { text: 'Scan the QR code because they seem eager to buy.', rating: 'risky', feedback: 'This is one of the most common payment scams.', tip: 'Stop immediately if someone asks for your PIN to "receive" funds.' }
          ]
        },
        {
          text: 'The buyer gets angry and says you are wasting their time.',
          choices: [
            { text: 'Block the buyer and report the account on the platform.', rating: 'safe', feedback: 'Scammers use anger to rush you. Blocking protects you.', tip: 'Tell a parent or trusted adult about any payment scam attempt.' }
          ]
        }
      ]
    },

    // 3. Privacy (2)
    {
      id: 'sc-7',
      topic: 'privacy',
      title: 'A stranger asks for your school name and address',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Keep your school name, home address, phone number, and daily routine private online.',
      steps: [
        {
          text: 'Someone you met in an online art community messages: "Your drawings are cool! Which school do you go to? Maybe we live nearby."',
          choices: [
            { text: 'Keep it vague: "Thanks! I prefer not to share my school or location online."', rating: 'safe', feedback: 'You can be friendly without sharing personal details.', tip: 'Never share your school, neighbourhood, or phone number with strangers.' },
            { text: 'Tell them your school name and area.', rating: 'risky', feedback: 'Sharing your school name makes it easy for strangers to find you in real life.', tip: 'Protect your real-world location.' }
          ]
        },
        {
          text: 'They ask for your WhatsApp number so they can "send art tips."',
          choices: [
            { text: 'Keep the chat on the platform or say no.', rating: 'safe', feedback: 'Moving to private messaging exposes your phone number.', tip: 'Tell a trusted adult if a stranger keeps pushing for personal info.' },
            { text: 'Share your number.', rating: 'risky', feedback: 'Your phone number can be used to find other accounts or harass you.', tip: 'Guard your phone number.' }
          ]
        }
      ]
    },
    {
      id: 'sc-8',
      topic: 'privacy',
      title: 'Location tag on a post',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Turn off live location tags and avoid posting photos that show your school uniform or street signs.',
      steps: [
        {
          text: 'You are about to post a photo outside your school gate with a live location tag.',
          choices: [
            { text: 'Remove the location tag and check that no school badge or street sign is visible.', rating: 'safe', feedback: 'Removing location tags stops strangers from tracking where you are.', tip: 'Post after you have left the place, or keep your account private.' },
            { text: 'Post it publicly with the live location tag.', rating: 'risky', feedback: 'Public live location tags tell anyone exactly where you are right now.', tip: 'Set your social media account to Private.' }
          ]
        },
        {
          text: 'You check your social app settings and see "Location Services: Always".',
          choices: [
            { text: 'Change it to "While Using" or "Never" for social apps.', rating: 'safe', feedback: 'Social apps do not need your background location.', tip: 'Review your privacy settings once a month.' }
          ]
        }
      ]
    },

    // 4. Cyberbullying (2)
    {
      id: 'sc-9',
      topic: 'bullying',
      title: 'Someone threatens to leak your private chat',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Do not pay or give in to threats. Save evidence, block, and talk to a trusted adult or use CyberShield Urgent Help.',
      steps: [
        {
          text: 'Someone messages you: "Send me ₹500 or more photos, or I will share screenshots of your private chat with everyone."',
          choices: [
            { text: 'Do not reply or send anything. Take screenshots of the threat right away.', rating: 'safe', feedback: 'Giving in to blackmail rarely stops it. Saving evidence is the first step.', tip: 'You are not alone—this is a crime, not your fault.' },
            { text: 'Pay or send what they ask so they delete it.', rating: 'risky', feedback: 'Blackmailers almost always ask for more once you pay.', tip: 'Never pay a blackmailer.' }
          ]
        },
        {
          text: 'Who should you tell next?',
          choices: [
            { text: 'Tell a parent, safeguarding teacher, or use CyberShield Urgent Help.', rating: 'safe', feedback: 'Trusted adults and safeguarding staff can help stop the threat safely.', tip: 'You can also call Childline 1098 or Cyber Crime 1930.' },
            { text: 'Keep it secret because you feel embarrassed.', rating: 'risky', feedback: 'Silence helps the person threatening you. Getting help stops it faster.', tip: 'Confidential help is available without judgement.' }
          ]
        }
      ]
    },
    {
      id: 'sc-10',
      topic: 'bullying',
      title: 'Mean comments in a class group',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Do not join in or reply with anger. Save screenshots, support the target privately, and report to a teacher.',
      steps: [
        {
          text: 'In your class chat group, two students start posting mean memes making fun of a classmate.',
          choices: [
            { text: 'Do not laugh or forward the memes. Message your classmate privately to check if they are okay.', rating: 'safe', feedback: 'Supporting the target makes a huge difference.', tip: 'Bystanders can stop bullying by refusing to join in.' },
            { text: 'Reply with a laughing emoji so you don\'t look uncool.', rating: 'risky', feedback: 'Joining in encourages the bullies and hurts your classmate.', tip: 'Stand up safely or report it.' }
          ]
        },
        {
          text: 'The mean messages keep coming. What should you do?',
          choices: [
            { text: 'Take screenshots and report it to your teacher or via CyberShield.', rating: 'safe', feedback: 'Reporting helps teachers step in and stop the harassment.', tip: 'You can report confidentially or anonymously.' }
          ]
        }
      ]
    },

    // 5. Digital identity (2)
    {
      id: 'sc-11',
      topic: 'identity',
      title: 'Fake account using your photo',
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'Report impersonation accounts on the platform, warn your friends, and tell a trusted adult.',
      steps: [
        {
          text: 'A friend tells you there is a new Instagram account using your name and profile photo, sending rude messages to people.',
          choices: [
            { text: 'Take screenshots of the fake profile and report it as "Impersonation" on Instagram.', rating: 'safe', feedback: 'Platforms take impersonation seriously when you report it with evidence.', tip: 'Ask 2–3 friends to report the fake account too.' },
            { text: 'Message the fake account and threaten them.', rating: 'risky', feedback: 'Engaging with the impersonator can escalate the situation.', tip: 'Document, report, and block.' }
          ]
        },
        {
          text: 'What else should you do?',
          choices: [
            { text: 'Warn your friends that it is not you, and tell a parent or safeguarding teacher.', rating: 'safe', feedback: 'Letting people know protects your reputation and gets adult support.', tip: 'Use CyberShield Level 2 Report if you need school help.' }
          ]
        }
      ]
    },
    {
      id: 'sc-12',
      topic: 'identity',
      title: "A friend's account sends a strange link",
      grade_band: '8-10',
      duration: '3 min',
      takeaway: 'If a friend sends an unusual link, verify with them through another channel—their account may be hacked.',
      steps: [
        {
          text: 'Your close friend sends a DM: "OMG look at this video of you!! [bit.ly/3x9k2]"',
          choices: [
            { text: 'Do not click. Call or text your friend on another app to ask if they really sent it.', rating: 'safe', feedback: 'Hacked accounts often send "look at this video of you" links to steal more logins.', tip: 'Never click unexpected shortened links.' },
            { text: 'Click it immediately because it came from your friend.', rating: 'risky', feedback: 'Even if it is your friend\'s account, it could be compromised.', tip: 'Verify out-of-band before clicking.' }
          ]
        },
        {
          text: 'Your friend says: "No, I didn\'t send that! My account was hacked."',
          choices: [
            { text: 'Help them change their password, enable 2FA, and warn mutual friends.', rating: 'safe', feedback: 'Quick action stops the worm from spreading to the whole class.', tip: 'Check logged-in devices after any hack.' }
          ]
        }
      ]
    }
  ],

  // 15 Fake or Real items (mix of SMS, email, URL, social post, screenshot)
  challenges: [
    { id: 'ch-1', type: 'SMS', topic: 'scams', content: 'BANK-ALERT: Your account is suspended. Click http://hdfc-verify-kyc.xyz within 2 hrs or lose access.', is_real: false, warning_signs: ['Uses a .xyz domain instead of the official bank domain', 'Creates false urgency ("within 2 hrs")', 'Banks never ask for KYC via random SMS links'] },
    { id: 'ch-2', type: 'Email', topic: 'passwords', content: 'From: security@accounts.google.com — "New sign-in on Windows. If this was you, you don\'t need to do anything. Review activity in your Google Account."', is_real: true, warning_signs: ['Sender is the official @accounts.google.com domain', 'Does not ask for your password or 2FA code', 'Directs you to check your account settings directly'] },
    { id: 'ch-3', type: 'Website Address', topic: 'scams', content: 'https://www.cbse.gov.in/', is_real: true, warning_signs: ['Uses official .gov.in government domain', 'Uses HTTPS encryption', 'Exact spelling of CBSE'] },
    { id: 'ch-4', type: 'Website Address', topic: 'scams', content: 'https://paytm-cashback-offer.tk/claim', is_real: false, warning_signs: ['Uses .tk free domain instead of paytm.com', 'Promises free cashback to lure clicks'] },
    { id: 'ch-5', type: 'Social Post', topic: 'scams', content: 'Official School Notice: "Annual Sports Day is on Friday 12 Dec. Parents can check the circular on the school portal."', is_real: true, warning_signs: ['No suspicious external links', 'Directs to the known school portal', 'No request for money or personal info'] },
    { id: 'ch-6', type: 'SMS', topic: 'scams', content: 'Congrats! You won ₹50,000 in KBC Lottery. WhatsApp your Aadhaar & bank details to +91-90000-XXXXX.', is_real: false, warning_signs: ['Unsolicited lottery win', 'Asks for Aadhaar and bank details over WhatsApp', 'Uses a personal mobile number'] },
    { id: 'ch-7', type: 'Email', topic: 'identity', content: 'From: support@instagrarn-help.com — "Your account will be deleted for copyright. Enter your password here to appeal."', is_real: false, warning_signs: ['Misspelled domain: "instagrarn" (r+n instead of m)', 'Threatens account deletion to create panic', 'Asks you to enter your password'] },
    { id: 'ch-8', type: 'SMS', topic: 'passwords', content: 'Your OTP for logging into DigiLocker is 482910. Do NOT share this OTP with anyone. -DigiLocker', is_real: true, warning_signs: ['Contains no clickable link', 'Explicitly warns not to share the OTP', 'Matches an action you requested'] },
    { id: 'ch-9', type: 'Social Post', topic: 'privacy', content: '"Tag 5 friends and comment your phone number + school name to win free gaming diamonds!"', is_real: false, warning_signs: ['Asks for personal info (phone number, school) publicly', 'Too-good-to-be-true free diamonds offer'] },
    { id: 'ch-10', type: 'Email', topic: 'scams', content: 'From: principal@yourschool.edu.in — "Reminder: Science Fair project submissions close this Thursday at 3 PM."', is_real: true, warning_signs: ['Official school .edu.in domain', 'No suspicious attachments or payment requests'] },
    { id: 'ch-11', type: 'Website Address', topic: 'scams', content: 'http://arnazon-sale-99.com/iphone', is_real: false, warning_signs: ['Uses HTTP (not HTTPS)', 'Misspelled "arnazon" instead of amazon', 'Unrealistic 99% off iPhone claim'] },
    { id: 'ch-12', type: 'SMS', topic: 'scams', content: 'Electricity Board: Your power will be cut tonight at 9:30 PM because your last bill failed. Call 98XXXX1234 immediately.', is_real: false, warning_signs: ['Threatens immediate disconnection tonight', 'Asks you to call a personal mobile number', 'Official boards use registered portals and helplines'] },
    { id: 'ch-13', type: 'Social Post', topic: 'identity', content: 'Verified School Club: "Photography Club meets every Wednesday in Room 204 after school."', is_real: true, warning_signs: ['Normal school announcement', 'No links, no personal data requested'] },
    { id: 'ch-14', type: 'Email', topic: 'passwords', content: 'From: noreply@github.com — "A new SSH key was added to your account. If this was not you, remove it in Settings."', is_real: true, warning_signs: ['Official @github.com sender', 'Clear security notice without asking for credentials'] },
    { id: 'ch-15', type: 'SMS', topic: 'scams', content: 'Dear Student, your scholarship of ₹15,000 is approved. Scan this QR code and enter your UPI PIN to receive it.', is_real: false, warning_signs: ['Asks for UPI PIN to "receive" money', 'Real scholarships are credited directly, never via QR scan'] }
  ],

  // Helper to expand challenges to 100 items and generate 50-level quiz questions
  get100Challenges: function () {
    const base = this.challenges;
    const types = ['SMS', 'Email', 'Website Address', 'Social Post'];
    const topics = ['scams', 'passwords', 'privacy', 'bullying', 'identity'];
    const extra = [];
    for (let i = base.length + 1; i <= 100; i++) {
      const isReal = i % 2 === 0;
      const type = types[i % types.length];
      const topic = topics[i % topics.length];
      extra.push({
        id: 'ch-' + i,
        type,
        topic,
        content: isReal
          ? `[Verified #${i}] Official School Portal: "Reminder — check your timetable on the school portal. No password or OTP needed."`
          : `[Alert #${i}] URGENT: Your account will be blocked in 1 hour! Click http://verify-now-${i}.xyz and enter your password.`,
        is_real: isReal,
        warning_signs: isReal
          ? ['Official notice with no suspicious links', 'Does not ask for passwords, OTP, or UPI PIN']
          : ['Creates false urgency ("in 1 hour")', 'Uses an untrusted .xyz link asking for credentials']
      });
    }
    return [...base, ...extra];
  },

  getLevelQuestions: function (level) {
    const beginnerBank = [
      { q: 'Someone you do not know asks for your school name and home address online. What should you do?', opts: ['Share it politely', 'Say no and keep it private', 'Post it in your bio'], ans: 1 },
      { q: 'A classmate sends mean memes about you in a group chat. What is the best first step?', opts: ['Reply angrily', 'Save screenshots, do not reply, and tell a trusted adult', 'Forward it to others'], ans: 1 },
      { q: 'Should you ever share your password with a close gaming friend?', opts: ['Yes, for 10 minutes', 'No, never share passwords', 'Only if they share theirs'], ans: 1 },
      { q: 'You receive a link saying "You won a free iPhone! Pay ₹99 delivery fee." What is this?', opts: ['A real prize', 'A phishing scam', 'A school notice'], ans: 1 },
      { q: 'Which helpline number in India is for children needing urgent support?', opts: ['1098 (Childline)', '9999', '1234'], ans: 0 },
      { q: 'Before posting a photo outside your school, what should you turn off?', opts: ['Live location tags', 'Brightness', 'Wi-Fi'], ans: 0 },
      { q: 'What makes a strong password?', opts: ['Your birthday', 'A long mix of random words, letters, and numbers', '123456'], ans: 1 },
      { q: 'If a stranger in a game asks for your phone number, what should you do?', opts: ['Give it to them', 'Refuse and block if they keep asking', 'Ask for theirs first'], ans: 1 },
      { q: 'Can you use CyberShield to ask a private question without filing a formal complaint?', opts: ['Yes, Level 1 Ask for Help', 'No, never', 'Only on weekends'], ans: 0 },
      { q: 'What should you do if you see a classmate being bullied in a chat group?', opts: ['Laugh along', 'Support them privately and report it to a teacher', 'Share it further'], ans: 1 },
      { q: 'Is it safe to use the same password for your email and every game?', opts: ['Yes, easier to remember', 'No, one leak can unlock everything', 'Only if it has 6 letters'], ans: 1 },
      { q: 'A pop-up says "Your phone has 5 viruses! Click here to clean." What should you do?', opts: ['Click immediately', 'Close the tab—it is a scareware scam', 'Download the app'], ans: 1 }
    ];

    const intermediateBank = [
      { q: 'To receive money via UPI, do you need to enter your UPI PIN?', opts: ['Yes', 'No, PIN is only for sending money', 'Only for amounts over ₹100'], ans: 1 },
      { q: 'What does 2FA (Two-Factor Authentication) do?', opts: ['Makes your screen brighter', 'Adds a second verification step to protect your account', 'Shares your password'], ans: 1 },
      { q: 'Which web address is most likely an official Indian exam board site?', opts: ['cbse-results-fast.xyz', 'cbse.gov.in', 'free-cbse-marks.tk'], ans: 1 },
      { q: 'A friend\'s account sends a strange "look at this video of you" link. What should you do?', opts: ['Click it right away', 'Verify with your friend on another app before clicking', 'Forward it to others'], ans: 1 },
      { q: 'You get a 2FA login prompt you did not start. What is the best action?', opts: ['Approve it so it goes away', 'Deny it and change your password immediately', 'Ignore it'], ans: 1 },
      { q: 'An email from "support@instagrarn-help.com" asks for your password. What is the red flag?', opts: ['Misspelled domain ("rn" instead of "m") and asks for password', 'It is from Instagram', 'It has no emojis'], ans: 0 },
      { q: 'You see a fake account using your photo. What should you do?', opts: ['Report it for impersonation and tell a trusted adult', 'Threaten the account', 'Ignore it'], ans: 0 },
      { q: 'A forwarded message promises a ₹10,000 scholarship if you share it with 10 friends. What is it?', opts: ['Official government scheme', 'A chain scam', 'A school circular'], ans: 1 },
      { q: 'Where should social media location services be set?', opts: ['Always On', 'While Using or Never', 'Public'], ans: 1 },
      { q: 'What happens to image metadata when you upload evidence on CyberShield?', opts: ['It is shared publicly', 'It is stripped on upload for privacy', 'It is emailed to classmates'], ans: 1 },
      { q: 'A buyer online asks you to scan a QR code to "receive" ₹3,000. What happens if you enter your PIN?', opts: ['You receive ₹3,000', 'Money is deducted from your account', 'Nothing'], ans: 1 },
      { q: 'What is "credential stuffing"?', opts: ['Saving passwords in a notebook', 'Hackers testing leaked passwords from one site on your other accounts', 'Creating a 2FA code'], ans: 1 }
    ];

    const advancedBank = [
      { q: 'If someone threatens to leak your private chat unless you pay them, what should you do?', opts: ['Pay them', 'Do not pay, save evidence, and use CyberShield Urgent Help', 'Delete everything and stay silent'], ans: 1 },
      { q: 'Which national helpline in India handles financial cyber fraud & online scams?', opts: ['1930', '1000', '5555'], ans: 0 },
      { q: 'When submitting an Anonymous report on CyberShield, what is stored?', opts: ['Your IP address and student ID', 'Only your report ID and private access key—no ID or IP', 'Your phone number'], ans: 1 },
      { q: 'Can CyberShield\'s Safe Exit button erase your browser history?', opts: ['Yes, completely', 'No—it leaves to a neutral page and states honestly it cannot erase history', 'Only on mobile'], ans: 1 },
      { q: 'Who can see your individual Cyber Safety Score on CyberShield?', opts: ['Your whole class', 'Only you—teachers only see class-level averages', 'Everyone on the internet'], ans: 1 },
      { q: 'If your account is hacked and you are locked out, what should you do first?', opts: ['Create a new account and ignore the old one', 'Use the platform\'s account recovery flow and warn friends', 'Pay a stranger to hack it back'], ans: 1 },
      { q: 'Why does CyberShield hide counts under 5 on the School Insights dashboard?', opts: ['To save screen space', 'To protect student anonymity so individuals cannot be identified', 'Because Chart.js cannot draw small numbers'], ans: 1 },
      { q: 'What is the difference between Confidential and Anonymous reporting?', opts: ['No difference', 'Confidential shares your identity with safeguarding staff; Anonymous hides your identity', 'Anonymous posts publicly'], ans: 1 },
      { q: 'Why should you never approve an unexpected 2FA push notification?', opts: ['It drains battery', 'It means someone already has your password and is trying to log in', 'It logs you out'], ans: 1 },
      { q: 'What is the best way to store unique passwords for 15 different accounts?', opts: ['Write them in a public doc', 'Use a trusted password manager with one strong master passphrase', 'Use the same password everywhere'], ans: 1 },
      { q: 'In CyberShield, what happens when a student triggers Level 3 Urgent Help?', opts: ['It waits 3 days in the queue', 'It sends an immediate high-priority alert to all safeguarding contacts', 'It posts on the school noticeboard'], ans: 1 },
      { q: 'If a stranger sends a shortened link (e.g. bit.ly) claiming to be a school notice, what should you do?', opts: ['Click it to check', 'Verify on the official school portal directly without clicking', 'Forward it to your class group'], ans: 1 }
    ];

    const pool = level <= 10 ? beginnerBank : (level <= 30 ? intermediateBank : advancedBank);
    const out = [];
    for (let i = 0; i < 10; i++) {
      const item = pool[(level * 3 + i) % pool.length];
      out.push({
        id: `lvl-${level}-q-${i + 1}`,
        level,
        q: `[Level ${level}] ${item.q}`,
        opts: item.opts,
        ans: item.ans
      });
    }
    return out;
  },

  // 10-question Baseline / Post-test Quiz
  quiz: [
    { id: 'q-1', topic: 'passwords', question: 'Your gaming friend asks for your password for 10 minutes. What should you do?', options: ['Share it and change it later', 'Say no—never share passwords', 'Send a screenshot of it'], correct: 1 },
    { id: 'q-2', topic: 'passwords', question: 'You get a 2FA login prompt you did not start. What is the best action?', options: ['Approve it so it goes away', 'Deny it and change your password', 'Ignore it'], correct: 1 },
    { id: 'q-3', topic: 'scams', question: 'Someone wants to pay you via UPI and asks you to enter your PIN to receive the money. Is this safe?', options: ['Yes, PIN is needed to receive', 'No, PIN is only for sending money', 'Only if it is under ₹500'], correct: 1 },
    { id: 'q-4', topic: 'scams', question: 'Which web address is most likely an official Indian exam board site?', options: ['cbse-results-fast.xyz', 'cbse.gov.in', 'free-cbse-marks.tk'], correct: 1 },
    { id: 'q-5', topic: 'privacy', question: 'What should you avoid sharing with online strangers?', options: ['Your favourite colour', 'Your school name and home address', 'Your favourite game'], correct: 1 },
    { id: 'q-6', topic: 'privacy', question: 'Before posting a photo outside your school, what should you check?', options: ['Turn off live location tags', 'Add your phone number in the caption', 'Make sure your uniform badge is zoomed in'], correct: 0 },
    { id: 'q-7', topic: 'bullying', question: 'Someone threatens to leak your private chat unless you pay them. What should you do first?', options: ['Pay them so they stop', 'Save screenshots, do not reply, and tell a trusted adult', 'Delete your account and tell no one'], correct: 1 },
    { id: 'q-8', topic: 'bullying', question: 'Mean memes about a classmate are shared in your class group. What is the safest, kindest action?', options: ['Laugh along', 'Do not join in, support your classmate, and report it', 'Forward it to other groups'], correct: 1 },
    { id: 'q-9', topic: 'identity', question: 'A fake account is using your photo and name. What should you do?', options: ['Report it for impersonation and warn friends', 'Message them angrily', 'Ignore it completely'], correct: 0 },
    { id: 'q-10', topic: 'identity', question: 'A friend\'s account sends a strange "look at this video of you" link. What should you do?', options: ['Click it right away', 'Verify with your friend on another channel before clicking', 'Forward it to others'], correct: 1 }
  ],

  // 'What should I do now?' Guidance (Section 6.7)
  guidance: [
    {
      id: 'bullying',
      title: 'Cyberbullying or Mean Messages',
      summary: 'Someone is harassing you, spreading rumours, or mocking you online.',
      steps: [
        'Do not reply to the mean messages—arguing often feeds the bully.',
        'Save evidence: take screenshots showing the username, message, and date.',
        'Block and report the account on the app or game.',
        'Talk to a trusted adult (parent, teacher, or school counsellor).',
        'Use CyberShield Level 2 (Confidential or Anonymous Report) if it involves schoolmates.'
      ]
    },
    {
      id: 'fake-account',
      title: 'Fake Account Using Your Photo',
      summary: 'Someone created a profile pretending to be you.',
      steps: [
        'Take screenshots of the fake profile URL, bio, and posts.',
        'Report the profile as "Impersonation" inside the platform.',
        'Ask 2–3 trusted friends to report it too.',
        'Tell a parent or safeguarding teacher so they can help.',
        'Use CyberShield Level 2 Report if you need school support.'
      ]
    },
    {
      id: 'scam',
      title: 'Online Scam or Phishing',
      summary: 'You clicked a suspicious link, shared details, or lost money.',
      steps: [
        'Stop communicating with the scammer immediately.',
        'If you entered a password on a fake site, change it right away and turn on 2FA.',
        'Save screenshots of the chat, link, or payment receipt.',
        'Tell a parent or trusted adult immediately.',
        'Call the National Cyber Crime Helpline 1930 if money was lost.'
      ]
    },
    {
      id: 'blackmail',
      title: 'Blackmail or Threats',
      summary: 'Someone is threatening to share private chats, photos, or information.',
      steps: [
        'Do NOT pay money or send more photos—blackmailers rarely stop.',
        'Do not delete the chat yet; take screenshots as evidence.',
        'Block the person after saving evidence.',
        'Tell a trusted adult right now—this is not your fault.',
        'Use CyberShield Level 3 (Urgent Help) or call Childline 1098.'
      ]
    },
    {
      id: 'takeover',
      title: 'Account Takeover (Hacked)',
      summary: 'You are locked out of your account or someone is posting as you.',
      steps: [
        'Use the platform\'s "Forgot Password" or "My account was hacked" recovery page.',
        'If you can still log in, change your password and sign out all other devices.',
        'Turn on Two-Factor Authentication (2FA).',
        'Warn friends not to click strange links sent from your account.',
        'Tell a trusted adult or teacher if you need help recovering it.'
      ]
    }
  ],

  // Initial seed reports for Teacher Dashboard
  seedReports: [
    {
      id: 'CS-2026-0041',
      level: 'urgent',
      category: 'Threatening messages',
      description: 'Someone from an unknown account is threatening to share edited photos unless I reply.',
      when: 'Today, 10:15 AM',
      platform: 'Instagram',
      mode: 'confidential',
      studentName: 'Aarav S. (Class 9B)',
      severity: 'high',
      status: 'Submitted',
      accessKeyHash: 'demo-key-41',
      evidence: ['screenshot_threat.png (metadata stripped)'],
      internalNotes: [],
      messages: [
        { sender: 'student', body: 'I am really scared to tell anyone at home yet.', createdAt: 'Today, 10:16 AM' }
      ],
      history: [
        { status: 'Submitted', by: 'System', at: 'Today, 10:16 AM' }
      ]
    },
    {
      id: 'CS-2026-0038',
      level: 'report',
      category: 'Fake social media account',
      description: 'A fake account is using my classmate\'s photo and posting mean comments.',
      when: 'Yesterday',
      platform: 'Instagram',
      mode: 'anonymous',
      studentName: 'Anonymous',
      severity: 'medium',
      status: 'Under review',
      accessKeyHash: 'KEY-3892',
      evidence: [],
      internalNotes: ['Checked with Class 8 coordinator; monitoring.'],
      messages: [
        { sender: 'staff', body: 'Thank you for reporting this. We are reviewing the account and will follow up.', createdAt: 'Yesterday, 4:00 PM' }
      ],
      history: [
        { status: 'Submitted', by: 'System', at: 'Yesterday, 2:10 PM' },
        { status: 'Under review', by: 'Ms. Priya (Safeguarding)', at: 'Yesterday, 3:55 PM' }
      ]
    },
    {
      id: 'CS-2026-0035',
      level: 'ask',
      category: 'Suspicious links or scams',
      description: 'Someone keeps sending me free game currency links in our group chat. Should I block them?',
      when: '2 days ago',
      platform: 'Discord',
      mode: 'confidential',
      studentName: 'Meera K. (Class 8A)',
      severity: 'low',
      status: 'Resolved',
      accessKeyHash: 'demo-key-35',
      evidence: [],
      internalNotes: ['Advised student to block and report.'],
      messages: [
        { sender: 'staff', body: 'Yes, please block and report the account. Never click free currency links!', createdAt: '2 days ago' }
      ],
      history: [
        { status: 'Submitted', by: 'System', at: '2 days ago' },
        { status: 'Resolved', by: 'Ms. Priya (Safeguarding)', at: '2 days ago' }
      ]
    }
  ]
};
