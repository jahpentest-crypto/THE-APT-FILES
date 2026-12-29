/* THE APT FILES — series data. Story text is plain data; the reader renders it with textContent only. */
window.APT_SEASON = {
  "brand": "THE APT FILES",
  "tagline": "Every attack has a story. Every defender has a mission.",
  "subtitle": "Eight case files. Eight battles for data. One team learning to see what others miss.",
  "characters": [
    {
      "name": "Marcus Vale",
      "role": "Senior SOC analyst / incident lead",
      "bio": "Measured under pressure. Marcus insists on evidence before attribution and on safe, coordinated containment.",
      "look": "Close-cropped hair, neat beard, square glasses, navy SOC jacket."
    },
    {
      "name": "Nina Okafor",
      "role": "Threat intelligence researcher",
      "bio": "Connects campaign reporting to telemetry without confusing resemblance with proof. She asks the questions that change the investigation.",
      "look": "Long braids, gold hoops, sharp eyes, cobalt field jacket."
    },
    {
      "name": "Alex Mensah",
      "role": "SOC analyst / detection engineer",
      "bio": "Fast with telemetry and curious about every anomaly. Alex turns raw events into timelines the whole team can understand.",
      "look": "Young analyst, close curls, headset, blue workstation jacket."
    },
    {
      "name": "The Phantom",
      "role": "Recurring fictional adversary persona",
      "bio": "A theatrical embodiment of stealthy intrusion tradecraft. The Phantom is a storytelling character, not a claim about one real APT operator.",
      "look": "Black hooded coat, angular silhouette, red-lit eyes; face never shown."
    },
    {
      "name": "Daniel Reed",
      "role": "Software engineer",
      "bio": "A conscientious engineer whose routine release becomes the opening of File 001.",
      "look": "Wavy hair, clear glasses, light shirt, coffee mug."
    }
  ],
  "attack": {
    "T1195.002": "Compromise Software Supply Chain",
    "T1041": "Exfiltration Over C2 Channel",
    "T1078": "Valid Accounts",
    "T1059.001": "PowerShell",
    "T1566.002": "Spearphishing Link",
    "T1566.001": "Spearphishing Attachment",
    "T1598": "Phishing for Information",
    "T0886": "Remote Services (ICS)",
    "T0826": "Loss of Availability (ICS)",
    "T1199": "Trusted Relationship",
    "T1114.002": "Remote Email Collection",
    "T1486": "Data Encrypted for Impact",
    "T1567.002": "Exfiltration to Cloud Storage",
    "T1490": "Inhibit System Recovery",
    "T1078.004": "Cloud Accounts",
    "T1530": "Data from Cloud Storage"
  },
  "sources": [
    {
      "label": "OWASP Top 10:2025 — categories",
      "url": "https://top10.owasp.org/2025/0x00_2025-Introduction/",
      "kind": "OWASP"
    },
    {
      "label": "OWASP Top 10 project overview",
      "url": "https://owasp.org/projects/Top-ten",
      "kind": "OWASP"
    },
    {
      "label": "MITRE ATT&CK — APT29 (G0016)",
      "url": "https://attack.mitre.org/groups/G0016/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — Lazarus Group (G0032)",
      "url": "https://attack.mitre.org/groups/G0032/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — Sandworm Team (G0034)",
      "url": "https://attack.mitre.org/groups/G0034/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — APT28 (G0007)",
      "url": "https://attack.mitre.org/groups/G0007/",
      "kind": "MITRE"
    },
    {
      "label": "T1195.002 — Compromise Software Supply Chain",
      "url": "https://attack.mitre.org/techniques/T1195/002/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1078 — Valid Accounts",
      "url": "https://attack.mitre.org/techniques/T1078/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1059.001 — PowerShell",
      "url": "https://attack.mitre.org/techniques/T1059/001/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1566.002 — Spearphishing Link",
      "url": "https://attack.mitre.org/techniques/T1566/002/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1566.001 — Spearphishing Attachment",
      "url": "https://attack.mitre.org/techniques/T1566/001/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1204.002 — Malicious File",
      "url": "https://attack.mitre.org/techniques/T1204/002/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1621 — MFA Request Generation",
      "url": "https://attack.mitre.org/techniques/T1621/",
      "kind": "ATT&CK"
    },
    {
      "label": "T0886 — Remote Services (ICS)",
      "url": "https://attack.mitre.org/techniques/T0886/",
      "kind": "ATT&CK"
    },
    {
      "label": "T0826 — Loss of Availability (ICS)",
      "url": "https://attack.mitre.org/techniques/T0826/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1486 — Data Encrypted for Impact",
      "url": "https://attack.mitre.org/techniques/T1486/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1567.002 — Exfiltration to Cloud Storage",
      "url": "https://attack.mitre.org/techniques/T1567/002/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1530 — Data from Cloud Storage",
      "url": "https://attack.mitre.org/techniques/T1530/",
      "kind": "ATT&CK"
    },
    {
      "label": "T1199 — Trusted Relationship",
      "url": "https://attack.mitre.org/techniques/T1199/",
      "kind": "ATT&CK"
    },
    {
      "label": "MITRE D3FEND — defensive countermeasure knowledge base",
      "url": "https://d3fend.mitre.org/",
      "kind": "D3FEND"
    },
    {
      "label": "MITRE ATT&CK — Enterprise matrix",
      "url": "https://attack.mitre.org/matrices/enterprise/",
      "kind": "ATT&CK"
    },
    {
      "label": "MITRE ATT&CK — ICS matrix",
      "url": "https://attack.mitre.org/matrices/ics/",
      "kind": "ATT&CK"
    },
    {
      "label": "MITRE ATT&CK — FIN6 (G0037)",
      "url": "https://attack.mitre.org/groups/G0037/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — APT38 (G0082)",
      "url": "https://attack.mitre.org/groups/G0082/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — APT41 (G0096)",
      "url": "https://attack.mitre.org/groups/G0096/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — Wizard Spider (G0102)",
      "url": "https://attack.mitre.org/groups/G0102/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — Volt Typhoon (G1017)",
      "url": "https://attack.mitre.org/groups/G1017/",
      "kind": "MITRE"
    },
    {
      "label": "MITRE ATT&CK — Scattered Spider (G1015)",
      "url": "https://attack.mitre.org/groups/G1015/",
      "kind": "MITRE"
    }
  ],
  "owasp": [
    [
      "A01:2025",
      "Broken Access Control",
      "No private routes, user accounts, or privileged actions exist in this read-only release."
    ],
    [
      "A02:2025",
      "Security Misconfiguration",
      "A restrictive CSP and response-header policy are supplied for compatible static hosts."
    ],
    [
      "A03:2025",
      "Software Supply Chain Failures",
      "No third-party runtime packages, CDNs, analytics, or remote fonts are used."
    ],
    [
      "A04:2025",
      "Cryptographic Failures",
      "No passwords or sensitive user data are collected; production must use HTTPS."
    ],
    [
      "A05:2025",
      "Injection",
      "Search text is used only for local matching; all displayed content uses DOM text APIs, never HTML string injection."
    ],
    [
      "A06:2025",
      "Insecure Design",
      "Static read-only design; no uploads, comments, payments, accounts, or backend actions."
    ],
    [
      "A07:2025",
      "Authentication Failures",
      "No authentication surface exists. Do not add login without a separate threat model."
    ],
    [
      "A08:2025",
      "Software or Data Integrity Failures",
      "Keep story data and assets reviewed and version-controlled; secure the publishing pipeline."
    ],
    [
      "A09:2025",
      "Security Logging & Alerting Failures",
      "No client telemetry is collected; configure hosting-level access logs and security alerts."
    ],
    [
      "A10:2025",
      "Mishandling of Exceptional Conditions",
      "Invalid episode/page states are safely clamped and unavailable content receives a controlled message."
    ]
  ],
  "seasons": [
    {
      "number": 1,
      "title": "The Invisible Enemy",
      "subtitle": "Eight standalone cases with one continuing cast.",
      "tagline": "Every attack has a story. Every defender has a mission.",
      "groups": [
        "APT29 (G0016)",
        "Lazarus Group (G0032)",
        "Sandworm Team (G0034)",
        "APT28 (G0007)"
      ],
      "episodes": [
        {
          "id": "file-001",
          "number": "001",
          "title": "The Silent Phantom",
          "subtitle": "The Trojan Update",
          "runtime": "6–7 min",
          "threat": "Supply-chain espionage",
          "threatLens": "APT29 / SolarWinds-style supply-chain tradecraft",
          "basis": "Fictional composite inspired by public reporting on software supply-chain compromise. It is not a reconstruction of every SolarWinds event or a claim that every recipient was further compromised.",
          "summary": "A trusted update enters the Orion-like environment. Marcus spots a quiet outbound anomaly while the Phantom begins to lean on legitimate access.",
          "hook": "THEY BUILT THE WALLS. HE BECAME PART OF THE FOUNDATION.",
          "tags": [
            "Supply chain",
            "Valid accounts",
            "PowerShell"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "The build server",
                  "setting": "A dim server room. The Phantom studies a glowing network map; one node reads ORION BUILD SERVER.",
                  "mood": "red",
                  "panel": "server",
                  "caption": "Somewhere in the shadows, months of patient reconnaissance appear to pay off.",
                  "dialogue": [
                    [
                      "PHANTOM",
                      "No brute force. No loud exploit. We make the trusted path our disguise."
                    ],
                    [
                      "NARRATOR",
                      "In a software supply-chain compromise, the danger can be introduced before an update reaches its customer."
                    ]
                  ],
                  "defender": "Protect build systems, dependencies, signing material, release pipelines, and software provenance.",
                  "techniques": [
                    "T1195.002"
                  ]
                },
                {
                  "number": 2,
                  "title": "Approved for release",
                  "setting": "A bright engineering floor. Daniel reviews a routine deployment while a second monitor shows the release pipeline.",
                  "mood": "gold",
                  "panel": "server",
                  "caption": "Across town, Daniel sees a normal release window. The audience sees the risk he cannot yet see.",
                  "dialogue": [
                    [
                      "DANIEL",
                      "Checks are green. The release is signed. I’m approving the deployment."
                    ],
                    [
                      "PHANTOM",
                      "A familiar logo can make a dangerous package look ordinary."
                    ],
                    [
                      "SFX",
                      "CLICK!  DEPLOY!"
                    ]
                  ],
                  "defender": "A valid signature is not a complete security review. Protect the build and release process that produced the artifact.",
                  "techniques": [
                    "T1195.002"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "The quiet morning",
                  "setting": "Inside the SOC, Alex leans back. Marcus studies a side monitor where outbound traffic has drifted from its baseline.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "The dashboards are green. One small line on one screen is not.",
                  "dialogue": [
                    [
                      "ALEX",
                      "Quiet morning. No malware alerts. Firewall looks clean."
                    ],
                    [
                      "MARCUS",
                      "Quiet is not the same as safe. Why is that host talking to a destination it never used before?"
                    ],
                    [
                      "ALEX",
                      "I’ll pull the endpoint and proxy timeline."
                    ]
                  ],
                  "defender": "Use baselines and correlate endpoint, DNS, proxy, identity, and egress data. No single alert tells the whole story.",
                  "techniques": [
                    "T1041"
                  ]
                },
                {
                  "number": 4,
                  "title": "The first anomaly",
                  "setting": "Nina joins the investigation. A timeline shows an update host, a new outbound pattern, and follow-on identity activity.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "The investigation changes when independent signals begin to line up.",
                  "dialogue": [
                    [
                      "NINA",
                      "The update host and the new outbound pattern overlap. That deserves a closer look."
                    ],
                    [
                      "MARCUS",
                      "No attribution yet. First establish what changed, what ran, and what it contacted."
                    ],
                    [
                      "ALEX",
                      "I’m preserving the relevant logs."
                    ]
                  ],
                  "defender": "Preserve evidence early. Separate observed facts from hypotheses and avoid naming an actor before the evidence supports it.",
                  "techniques": [
                    "T1078"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The borrowed key",
                  "setting": "The Phantom walks through a stylized digital corridor. A valid account badge opens a door that should have been harder to reach.",
                  "mood": "red",
                  "panel": "cloud",
                  "caption": "The attacker does not need to make a noisy entrance if legitimate access has already been abused.",
                  "dialogue": [
                    [
                      "PHANTOM",
                      "Why break the door when a working key is quieter?"
                    ],
                    [
                      "NARRATOR",
                      "Valid accounts can be abused for access, persistence, privilege escalation, or defense evasion."
                    ]
                  ],
                  "defender": "Review account context: user, device, source, time, privilege, and whether the activity matches the normal role.",
                  "techniques": [
                    "T1078"
                  ]
                },
                {
                  "number": 6,
                  "title": "A familiar tool",
                  "setting": "A terminal glows in the dark. PowerShell appears on screen; the suspicious detail is the context around its use.",
                  "mood": "red",
                  "panel": "ics",
                  "caption": "A legitimate administration tool can still be used in an intrusion. The tool name alone is not the verdict.",
                  "dialogue": [
                    [
                      "PHANTOM",
                      "A familiar tool. An unfamiliar purpose."
                    ],
                    [
                      "MARCUS (COMMS)",
                      "Check the parent process, script logging, account, host, and command context. Don’t alert on PowerShell just because it exists."
                    ]
                  ],
                  "defender": "Collect PowerShell and process telemetry. Distinguish authorized administration from unusual execution; PowerShell use is not automatically fileless.",
                  "techniques": [
                    "T1059.001"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "Checkmate",
                  "setting": "The SOC incident board lights red. Marcus coordinates containment while Nina scopes the update path and Alex protects evidence.",
                  "mood": "red",
                  "panel": "boardroom",
                  "caption": "The team moves from alert triage to coordinated incident response.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Escalate. Revoke affected sessions, secure the identities, and isolate confirmed compromised systems."
                    ],
                    [
                      "NINA",
                      "Scope every system that received the release. Preserve the build and deployment evidence."
                    ],
                    [
                      "ALEX",
                      "Containment is underway!"
                    ]
                  ],
                  "defender": "Coordinate containment with incident-response plans. Revoke affected sessions, isolate confirmed systems, preserve evidence, and assess downstream exposure.",
                  "techniques": [
                    "T1195.002",
                    "T1078"
                  ]
                },
                {
                  "number": 8,
                  "title": "The last light",
                  "setting": "The Phantom’s access display goes dark. On a separate monitor, one unexplained beacon blinks once—then disappears.",
                  "mood": "gold",
                  "panel": "phish",
                  "caption": "The immediate intrusion is contained in our fictional scenario. The investigation is not over.",
                  "dialogue": [
                    [
                      "PHANTOM",
                      "You closed one door."
                    ],
                    [
                      "MARCUS",
                      "Then we find the next one."
                    ],
                    [
                      "NARRATOR",
                      "Trust nothing blindly. Verify software, identities, sessions, and behavior."
                    ]
                  ],
                  "defender": "Recovery includes trusted rebuilds, credential rotation, vendor coordination, root-cause analysis, and lessons learned.",
                  "techniques": [
                    "T1195.002",
                    "T1078",
                    "T1059.001"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-002",
          "number": "002",
          "title": "The Dream Job Trap",
          "subtitle": "A recruiter with a hidden agenda",
          "runtime": "5–7 min",
          "threat": "Targeted social engineering",
          "threatLens": "Lazarus Group / Operation Dream Job as a research lens",
          "basis": "Fictional recruitment-lure scenario. MITRE documents Operation Dream Job under Lazarus Group, but the characters, company, message, and incident here are invented.",
          "summary": "An aerospace engineer receives a career opportunity that feels too specific to be random. Nina notices the link and identity trail do not add up.",
          "hook": "THE OFFER OF A LIFETIME. THE COST OF ONE CLICK.",
          "tags": [
            "Spearphishing",
            "Social engineering",
            "Endpoint investigation"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "The perfect opportunity",
                  "setting": "Jules, an aerospace engineer, reads a polished recruiter message on a personal device after work.",
                  "mood": "gold",
                  "panel": "phish",
                  "caption": "The message knows the job title, project language, and career ambition. That is why it feels convincing.",
                  "dialogue": [
                    [
                      "JULES",
                      "They know my work. The salary is unreal."
                    ],
                    [
                      "NINA (CHAT)",
                      "A tailored message can still be a lure. Who is the sender, and where does that link actually go?"
                    ],
                    [
                      "JULES",
                      "I haven’t opened it yet."
                    ]
                  ],
                  "defender": "Verify recruiters through independently sourced contact channels. Do not rely on the contact details inside an unsolicited message.",
                  "techniques": [
                    "T1566.002"
                  ]
                },
                {
                  "number": 2,
                  "title": "The link behind the smile",
                  "setting": "The recruiter portal looks professional, but its domain does not match the company’s real web presence.",
                  "mood": "red",
                  "panel": "phish",
                  "caption": "The trap is not a cartoon warning sign. It is a familiar process with one detail out of place.",
                  "dialogue": [
                    [
                      "JULES",
                      "The page looks real."
                    ],
                    [
                      "NINA",
                      "Appearance is cheap. Check the domain, sender history, and whether the process exists on the employer’s official careers site."
                    ],
                    [
                      "JULES",
                      "I’m reporting it instead of signing in."
                    ]
                  ],
                  "defender": "Use phishing-resistant authentication and report suspicious links. A padlock alone does not prove a site is legitimate.",
                  "techniques": [
                    "T1566.002"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "A suspicious attachment",
                  "setting": "Jules forwards the message to the security team. Alex examines the attachment metadata in a controlled analysis workflow.",
                  "mood": "blue",
                  "panel": "phish",
                  "caption": "No one needs to open a suspicious file on a production workstation to begin an investigation.",
                  "dialogue": [
                    [
                      "ALEX",
                      "The message is aimed at one engineer, and the attachment is unexpected."
                    ],
                    [
                      "MARCUS",
                      "Keep it in the analysis workflow. Preserve headers, URLs, hashes, and delivery context."
                    ],
                    [
                      "JULES",
                      "I’m glad I asked first."
                    ]
                  ],
                  "defender": "Use safe analysis environments, mail security controls, and user reporting. Preserve the original message for investigation.",
                  "techniques": [
                    "T1566.001"
                  ]
                },
                {
                  "number": 4,
                  "title": "The human signal",
                  "setting": "Nina compares the lure with known public reporting on targeted recruitment campaigns.",
                  "mood": "blue",
                  "panel": "phish",
                  "caption": "Threat intelligence provides context. It does not turn resemblance into attribution.",
                  "dialogue": [
                    [
                      "NINA",
                      "This resembles a known recruitment-lure pattern. That is a lead—not proof of who sent this message."
                    ],
                    [
                      "MARCUS",
                      "Exactly. We describe the behavior we can demonstrate."
                    ],
                    [
                      "ALEX",
                      "I’ll check whether anyone else received the same lure."
                    ]
                  ],
                  "defender": "Distinguish threat-pattern similarity from actor attribution. Share indicators with context and confidence levels.",
                  "techniques": [
                    "T1598"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The near miss",
                  "setting": "The team discovers that Jules did not submit credentials, but another employee visited the same site earlier.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "The incident is no longer just a suspicious email. It has become a scope question.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Find out whether anyone entered credentials, approved a prompt, or downloaded a file."
                    ],
                    [
                      "NINA",
                      "I’m checking identity-provider events and web proxy records."
                    ],
                    [
                      "ALEX",
                      "I’ll identify recipients and preserve the message copies."
                    ]
                  ],
                  "defender": "Scope the campaign across mailboxes, browsers, identity logs, and endpoints. Reset or revoke access only where evidence indicates exposure.",
                  "techniques": [
                    "T1566.002"
                  ]
                },
                {
                  "number": 6,
                  "title": "The identity checkpoint",
                  "setting": "An identity dashboard shows a blocked sign-in attempt associated with the campaign’s fake portal.",
                  "mood": "blue",
                  "panel": "ransom",
                  "caption": "The identity provider becomes another evidence source—not a substitute for user context.",
                  "dialogue": [
                    [
                      "NINA",
                      "The attempted sign-in was blocked. We have no evidence of account takeover from this event."
                    ],
                    [
                      "JULES",
                      "So reporting it helped?"
                    ],
                    [
                      "MARCUS",
                      "It gave us a chance to investigate before the lure spread."
                    ]
                  ],
                  "defender": "Correlate sign-in telemetry with the reported URL and affected users. Document what is confirmed and what remains unknown.",
                  "techniques": [
                    "T1566.002"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "The warning goes out",
                  "setting": "The security team sends a verified internal advisory and blocks the malicious destination through approved controls.",
                  "mood": "gold",
                  "panel": "ransom",
                  "caption": "A good response reaches people without amplifying the attacker’s message.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Send the advisory through our trusted channel. Give staff a safe way to report similar messages."
                    ],
                    [
                      "NINA",
                      "The advisory will explain the recruiter pretext, the lookalike domain, and what to do if someone interacted."
                    ],
                    [
                      "ALEX",
                      "No forwarding active malicious links without safeguards."
                    ]
                  ],
                  "defender": "Use trusted internal communications, safe indicators, and simple reporting instructions. Avoid spreading active malicious links.",
                  "techniques": [
                    "T1566.002"
                  ]
                },
                {
                  "number": 8,
                  "title": "The real interview",
                  "setting": "Jules closes the fake portal and opens the company’s official careers page. A real recruiter confirms the job opening by a separately verified channel.",
                  "mood": "gold",
                  "panel": "soc",
                  "caption": "The best defense is not cynicism. It is independent verification.",
                  "dialogue": [
                    [
                      "JULES",
                      "I nearly traded my access for a dream job."
                    ],
                    [
                      "NINA",
                      "A real opportunity survives a verification step."
                    ],
                    [
                      "NARRATOR",
                      "The next message may be more convincing. Make verification part of the process."
                    ]
                  ],
                  "defender": "Teach staff to verify requests out-of-band and report targeted lures early.",
                  "techniques": [
                    "T1566.002"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-003",
          "number": "003",
          "title": "Blackout Protocol",
          "subtitle": "The line between IT and OT",
          "runtime": "6–8 min",
          "threat": "Industrial control system disruption",
          "threatLens": "Sandworm Team / public electric-grid incident patterns",
          "basis": "Fictional utility scenario informed by MITRE’s ICS descriptions of remote services and loss-of-availability behaviors. No real facility or operational procedure is depicted.",
          "summary": "An unusual remote session appears near a utility’s operational environment. The defenders must protect people and equipment before chasing the adversary.",
          "hook": "WHEN THE LIGHTS FLICKER, EVERY SECOND HAS A PHYSICAL CONSEQUENCE.",
          "tags": [
            "ICS / OT",
            "Remote access",
            "Safety-first response"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "A quiet control room",
                  "setting": "A utility control room hums at night. Operator Ama notices a maintenance session outside the planned support window.",
                  "mood": "blue",
                  "panel": "ics",
                  "caption": "In operational technology, a suspicious connection may affect physical processes.",
                  "dialogue": [
                    [
                      "AMA",
                      "That vendor session wasn’t on tonight’s maintenance schedule."
                    ],
                    [
                      "MARCUS",
                      "Do not interrupt a live process blindly. Confirm with the control-room lead and the approved support roster."
                    ],
                    [
                      "AMA",
                      "I’m checking through the safety procedure."
                    ]
                  ],
                  "defender": "Maintain an approved remote-access matrix, explicit maintenance windows, and safety-led escalation for OT environments.",
                  "techniques": [
                    "T0886"
                  ]
                },
                {
                  "number": 2,
                  "title": "The unplanned path",
                  "setting": "A remote support gateway shows a connection to an engineering segment from an unexpected source.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "The question is not just whether remote access is allowed. It is whether this path, account, source, and time are authorized.",
                  "dialogue": [
                    [
                      "NINA",
                      "The access path is valid, but the session context is wrong."
                    ],
                    [
                      "AMA",
                      "We’ll follow the site’s incident and safety playbook before changing anything."
                    ],
                    [
                      "MARCUS",
                      "Good. Safety first; then contain the access path."
                    ]
                  ],
                  "defender": "Restrict remote services through approved jump hosts, strong identity controls, network segmentation, and documented vendor access.",
                  "techniques": [
                    "T0886"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "Two networks, one risk",
                  "setting": "The SOC and control engineers compare corporate and OT network diagrams. A boundary that looked clean on paper has a narrow dependency.",
                  "mood": "gold",
                  "panel": "soc",
                  "caption": "The boundary between enterprise IT and plant operations must be understood, monitored, and tested.",
                  "dialogue": [
                    [
                      "ALEX",
                      "The remote-support path crosses the boundary through a managed gateway."
                    ],
                    [
                      "AMA",
                      "That gateway is required for maintenance. It cannot simply disappear."
                    ],
                    [
                      "MARCUS",
                      "Then we control the route and the session, not pretend the connection does not exist."
                    ]
                  ],
                  "defender": "Map IT/OT conduits and dependencies. Segment by operational need and test isolation plans before incidents.",
                  "techniques": [
                    "T0886"
                  ]
                },
                {
                  "number": 4,
                  "title": "The safety pause",
                  "setting": "The control-room lead confirms the process is stable and authorizes a controlled pause to investigate the access path.",
                  "mood": "blue",
                  "panel": "boardroom",
                  "caption": "The defenders resist the urge to improvise. A safe response is part of a secure response.",
                  "dialogue": [
                    [
                      "AMA",
                      "Process is stable. We have authorization to suspend this remote maintenance session."
                    ],
                    [
                      "MARCUS",
                      "Record the time, approver, system state, and evidence before and after the change."
                    ],
                    [
                      "ALEX",
                      "The session is now terminated at the gateway."
                    ]
                  ],
                  "defender": "Use pre-approved OT incident runbooks, change control, safety engineering, and evidence preservation.",
                  "techniques": ["T0886"]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The alarm that matters",
                  "setting": "A process availability alert appears. Operators switch to established safe operating procedures while engineers assess affected assets.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "The priority is protecting people and service continuity, not winning a race against the attacker.",
                  "dialogue": [
                    [
                      "AMA",
                      "We have a process alarm. Moving to the approved safe operating procedure."
                    ],
                    [
                      "NINA",
                      "I’m correlating the timeline with remote-access logs."
                    ],
                    [
                      "MARCUS",
                      "No one makes an unapproved change to a controller."
                    ]
                  ],
                  "defender": "Prepare safe-state procedures, manual fallback, recovery priorities, and coordinated communications before an OT incident.",
                  "techniques": [
                    "T0826"
                  ]
                },
                {
                  "number": 6,
                  "title": "No cowboy fixes",
                  "setting": "A technician suggests rebooting an engineering workstation. Ama stops him and calls the control engineer.",
                  "mood": "gold",
                  "panel": "boardroom",
                  "caption": "A familiar IT fix can be dangerous when applied to a physical process without operational approval.",
                  "dialogue": [
                    [
                      "TECHNICIAN",
                      "I can just reboot the workstation—"
                    ],
                    [
                      "AMA",
                      "Not without the control engineer. We protect the process first."
                    ],
                    [
                      "MARCUS",
                      "We preserve volatile evidence where safe and follow the OT response plan."
                    ]
                  ],
                  "defender": "Do not improvise disruptive actions on control systems. Use asset-specific response procedures and operational approval.",
                  "techniques": [
                    "T0826"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "Contain the route",
                  "setting": "The approved remote access route is suspended, credentials are reviewed, and engineers verify system state from trusted consoles.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "The team contains the suspected access path without guessing at the state of the plant.",
                  "dialogue": [
                    [
                      "NINA",
                      "The unexpected session is contained. We still need to determine what it touched."
                    ],
                    [
                      "AMA",
                      "Process status is stable. Engineering is validating device configurations."
                    ],
                    [
                      "MARCUS",
                      "Keep the incident open until we verify integrity and recovery."
                    ]
                  ],
                  "defender": "Scope access across the OT environment, validate configurations, and preserve forensic evidence with engineering oversight.",
                  "techniques": [
                    "T0886",
                    "T0826"
                  ]
                },
                {
                  "number": 8,
                  "title": "Lights back, lessons forward",
                  "setting": "The control room returns to steady operations. Ama updates the maintenance-access register as dawn arrives.",
                  "mood": "gold",
                  "panel": "ics",
                  "caption": "The lights return, but the work continues: verify, recover, learn, and test.",
                  "dialogue": [
                    [
                      "AMA",
                      "The plant is stable. The access path needs a redesign, not just a password change."
                    ],
                    [
                      "MARCUS",
                      "Agreed. Reduce standing access and make every remote session accountable."
                    ],
                    [
                      "NARRATOR",
                      "In OT security, resilience is measured in safe operations—not just green dashboards."
                    ]
                  ],
                  "defender": "Review vendor access, segmentation, monitoring, and recovery exercises with both security and operations teams.",
                  "techniques": [
                    "T0886",
                    "T0826"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-004",
          "number": "004",
          "title": "The Paper Crown",
          "subtitle": "A trusted account, a false command",
          "runtime": "5–7 min",
          "threat": "Targeted credential compromise",
          "threatLens": "APT28 / targeted intrusion behaviors",
          "basis": "Fictional research-institute scenario. APT28 is a real tracked threat group; the characters and incident are invented and do not represent a specific attributed campaign.",
          "summary": "A research director receives a message that appears to come from a trusted partner. The SOC discovers that the sender identity has been abused.",
          "hook": "THE MOST DANGEROUS MESSAGE MAY COME FROM SOMEONE YOU KNOW.",
          "tags": [
            "Targeted phishing",
            "Valid accounts",
            "Privilege review"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "The familiar sender",
                  "setting": "Dr. Kofi receives a document-sharing notification that appears to come from a long-standing research partner.",
                  "mood": "gold",
                  "panel": "soc",
                  "caption": "The display name is familiar. The request is urgent. The destination is unfamiliar.",
                  "dialogue": [
                    [
                      "KOFI",
                      "They need the revised research brief before the board call."
                    ],
                    [
                      "NINA",
                      "Did you expect a document from them today?"
                    ],
                    [
                      "KOFI",
                      "No. I’ll verify with our partner contact first."
                    ]
                  ],
                  "defender": "Confirm unexpected document requests using a known contact method, not reply details in the message.",
                  "techniques": ["T1566.002"]
                },
                {
                  "number": 2,
                  "title": "A crown made of paper",
                  "setting": "Nina inspects the message header and delivery context. The sender identity is not what it appears to be.",
                  "mood": "red",
                  "panel": "phish",
                  "caption": "A forged identity can wear the language and branding of a trusted relationship.",
                  "dialogue": [
                    [
                      "NINA",
                      "The sender display name matches, but the authentication results and reply path do not."
                    ],
                    [
                      "MARCUS",
                      "Treat it as suspected impersonation. Preserve the message and search for related deliveries."
                    ],
                    [
                      "ALEX",
                      "I’m checking the mail telemetry."
                    ]
                  ],
                  "defender": "Use email authentication, anti-impersonation controls, safe attachment handling, and mailbox investigation.",
                  "techniques": ["T1566.002"]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "One account, many doors",
                  "setting": "The SOC reviews sign-in activity for a partner account and finds access inconsistent with its normal device and location pattern.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "The account may be valid. The activity still needs explanation.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "The account exists, but the session is out of character."
                    ],
                    [
                      "NINA",
                      "Let’s check device compliance, application consent, and the account’s recent access history."
                    ],
                    [
                      "ALEX",
                      "I’ll compare it against the normal partner workflow."
                    ]
                  ],
                  "defender": "Use conditional access, device posture, least privilege, and risk-based authentication for partner identities.",
                  "techniques": [
                    "T1078"
                  ]
                },
                {
                  "number": 4,
                  "title": "The false instruction",
                  "setting": "A shared project workspace contains a new request to change permissions. Kofi refuses to approve it until the partner confirms by phone.",
                  "mood": "gold",
                  "panel": "soc",
                  "caption": "The attacker wants the organization to treat a digital instruction as authority.",
                  "dialogue": [
                    [
                      "KOFI",
                      "We don’t change access because a message tells us to."
                    ],
                    [
                      "MARCUS",
                      "Exactly. Separate the request channel from the approval channel."
                    ],
                    [
                      "NINA",
                      "The partner confirms their mailbox was compromised."
                    ]
                  ],
                  "defender": "Require dual control and out-of-band verification for privileged changes and sensitive data transfers.",
                  "techniques": [
                    "T1199"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "Cut the borrowed access",
                  "setting": "The team revokes the suspicious session, resets exposed credentials, and reviews connected applications and delegated permissions.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "Containment must cover the account and the trust it was granted.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Revoke the sessions and review every application or token associated with this account."
                    ],
                    [
                      "NINA",
                      "We’ll coordinate with the partner’s security team."
                    ],
                    [
                      "KOFI",
                      "And hold the document release until we verify the recipient list."
                    ]
                  ],
                  "defender": "Review sessions, application grants, delegated permissions, and recent privilege changes—not only passwords.",
                  "techniques": [
                    "T1078"
                  ]
                },
                {
                  "number": 6,
                  "title": "The evidence board",
                  "setting": "Alex builds a timeline from email, identity, and collaboration logs. One access event leads to another question.",
                  "mood": "blue",
                  "panel": "phish",
                  "caption": "A timeline turns scattered records into a defensible incident narrative.",
                  "dialogue": [
                    [
                      "ALEX",
                      "We have the delivery, the unusual sign-in, and the permission-change request."
                    ],
                    [
                      "MARCUS",
                      "Mark what is confirmed. Keep assumptions in a separate column."
                    ],
                    [
                      "NINA",
                      "Then share indicators with the partner, with confidence and context."
                    ]
                  ],
                  "defender": "Correlate logs from email, identity, and collaboration systems. Keep chain of custody and confidence levels clear.",
                  "techniques": [
                    "T1114.002"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "The partner bridge",
                  "setting": "The two organizations hold a joint incident call. They agree on a clean contact route and a shared access review.",
                  "mood": "gold",
                  "panel": "boardroom",
                  "caption": "Third-party security is a relationship discipline, not just a contract clause.",
                  "dialogue": [
                    [
                      "PARTNER LEAD",
                      "Our mailbox was compromised. We’ve revoked its sessions and started our investigation."
                    ],
                    [
                      "MARCUS",
                      "We’ll rotate any shared secrets and review all delegated access."
                    ],
                    [
                      "KOFI",
                      "No more urgent approvals without a second channel."
                    ]
                  ],
                  "defender": "Define incident notification, access revocation, evidence sharing, and recovery responsibilities in partner agreements.",
                  "techniques": [
                    "T1199"
                  ]
                },
                {
                  "number": 8,
                  "title": "The paper crown falls",
                  "setting": "The suspicious permissions are removed. The legitimate partner contact confirms the final research package through a separate verified route.",
                  "mood": "gold",
                  "panel": "soc",
                  "caption": "The crown was never authority. It was only a picture of authority.",
                  "dialogue": [
                    [
                      "NINA",
                      "The impersonation worked because we were trained to trust the name."
                    ],
                    [
                      "MARCUS",
                      "Now we trust verified identity and context."
                    ],
                    [
                      "NARRATOR",
                      "A trusted account is not a trusted action."
                    ]
                  ],
                  "defender": "Review third-party accounts regularly, minimize persistent access, and require strong verification for sensitive actions.",
                  "techniques": [
                    "T1078"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-005",
          "number": "005",
          "title": "The Ransom Clock",
          "subtitle": "The night the files stopped opening",
          "runtime": "6–8 min",
          "threat": "Ransomware and data extortion",
          "threatLens": "Modern ransomware ecosystem; no single group attribution",
          "basis": "Fictional ransomware incident assembled from common publicly documented behaviors. No payload, exploit chain, or operational deployment instructions are provided.",
          "summary": "A manufacturing firm faces simultaneous data-theft concerns and file encryption. The SOC must preserve evidence, contain spread, and protect recovery systems.",
          "hook": "THE CLOCK IS COUNTING DOWN. THE RESPONSE CANNOT BE A GUESS.",
          "tags": [
            "Ransomware",
            "Data exfiltration",
            "Recovery"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "The first locked file",
                  "setting": "A finance analyst opens a project folder and finds that documents no longer open. A ransom note appears.",
                  "mood": "red",
                  "panel": "ransom",
                  "caption": "The warning arrives after availability has already been affected.",
                  "dialogue": [
                    [
                      "FINANCE ANALYST",
                      "My files are renamed. The shared folder is locked."
                    ],
                    [
                      "MARCUS",
                      "Isolate the affected workstation using the incident procedure. Do not wipe it or delete the evidence."
                    ],
                    [
                      "ALEX",
                      "I’m checking whether this is isolated or spreading."
                    ]
                  ],
                  "defender": "Follow ransomware response procedures: isolate affected assets, preserve evidence, and establish scope before recovery.",
                  "techniques": [
                    "T1486"
                  ]
                },
                {
                  "number": 2,
                  "title": "The second alarm",
                  "setting": "Nina sees unusual outbound transfers from a file server in the same time window as the encryption activity.",
                  "mood": "red",
                  "panel": "ransom",
                  "caption": "Encryption may be only one part of the impact. The team must investigate possible data theft too.",
                  "dialogue": [
                    [
                      "NINA",
                      "We have unusual outbound volume before the file-locking event."
                    ],
                    [
                      "MARCUS",
                      "Treat exfiltration as a separate question. Which data, which destination, and what evidence?"
                    ],
                    [
                      "ALEX",
                      "I’m preserving proxy and cloud audit logs."
                    ]
                  ],
                  "defender": "Investigate data access and outbound transfer separately from encryption. Preserve cloud, proxy, and endpoint evidence.",
                  "techniques": [
                    "T1567.002"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "Stop the spread",
                  "setting": "The incident commander convenes IT, legal, communications, and business continuity. Network isolation is applied to confirmed affected segments.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "The response is coordinated because the impact is bigger than the SOC.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Isolate confirmed affected segments and protect backups. No improvising on core services."
                    ],
                    [
                      "IT LEAD",
                      "We have a known-good backup tier separated from production."
                    ],
                    [
                      "NINA",
                      "Keep the outbound-transfer investigation running."
                    ]
                  ],
                  "defender": "Use network segmentation, protected backup tiers, response roles, and business continuity plans.",
                  "techniques": [
                    "T1486"
                  ]
                },
                {
                  "number": 4,
                  "title": "The recovery question",
                  "setting": "A business executive asks whether the team can restore everything immediately. Marcus refuses to guess.",
                  "mood": "gold",
                  "panel": "boardroom",
                  "caption": "Restoration without understanding the scope can reintroduce compromised systems.",
                  "dialogue": [
                    [
                      "EXECUTIVE",
                      "Can we just restore the file servers?"
                    ],
                    [
                      "MARCUS",
                      "Only after we establish a trusted restore point and confirm the environment is safe."
                    ],
                    [
                      "ALEX",
                      "I’ll validate the backup catalog and integrity checks."
                    ]
                  ],
                  "defender": "Test backups, validate restore points, rebuild from trusted sources, and address the initial access path before reconnecting.",
                  "techniques": [
                    "T1486"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The extortion note",
                  "setting": "A message demands payment and claims to hold stolen designs. Legal and incident leadership preserve the communication.",
                  "mood": "red",
                  "panel": "ransom",
                  "caption": "A criminal claim is not proof. The data-theft allegation must be independently investigated.",
                  "dialogue": [
                    [
                      "NINA",
                      "The note claims the designs were copied."
                    ],
                    [
                      "MARCUS",
                      "We verify the claim through logs and data-access evidence. Follow the approved response process."
                    ],
                    [
                      "LEGAL LEAD",
                      "Preserve every communication."
                    ]
                  ],
                  "defender": "Coordinate legal, privacy, law-enforcement, and regulatory decisions with qualified incident leadership.",
                  "techniques": [
                    "T1567.002",
                    "T1486"
                  ]
                },
                {
                  "number": 6,
                  "title": "The backup vault",
                  "setting": "The recovery team verifies offline backups and begins restoration in a clean environment while responders continue hunting for persistence.",
                  "mood": "blue",
                  "panel": "bank",
                  "caption": "A backup is useful only when it is protected, tested, and known to be clean.",
                  "dialogue": [
                    [
                      "IT LEAD",
                      "The offline backup set passed integrity checks."
                    ],
                    [
                      "MARCUS",
                      "Restore into the isolated recovery environment first."
                    ],
                    [
                      "ALEX",
                      "We’ll monitor before reconnecting services."
                    ]
                  ],
                  "defender": "Maintain immutable or offline backups, regularly test restoration, and monitor restored assets before production reconnection.",
                  "techniques": [
                    "T1490"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "The clock slows",
                  "setting": "Core services return in stages. The company communicates verified facts to employees and customers while the investigation continues.",
                  "mood": "gold",
                  "panel": "ransom",
                  "caption": "Calm, accurate communication is part of incident response.",
                  "dialogue": [
                    [
                      "EXECUTIVE",
                      "What can we tell staff?"
                    ],
                    [
                      "NINA",
                      "What we know, what we don’t know, which services are affected, and where updates will appear."
                    ],
                    [
                      "MARCUS",
                      "No speculation. No unsupported claims."
                    ]
                  ],
                  "defender": "Use an approved communications plan with clear ownership, factual updates, and privacy/legal review.",
                  "techniques": []
                },
                {
                  "number": 8,
                  "title": "After the countdown",
                  "setting": "The last critical service is restored. The team reviews the entry path, segmentation gaps, and recovery decisions.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "The files are back. The lessons must stay.",
                  "dialogue": [
                    [
                      "ALEX",
                      "We restored the service. The initial access path is still under review."
                    ],
                    [
                      "MARCUS",
                      "Then the incident is not closed. We close the gaps, validate controls, and test the plan."
                    ],
                    [
                      "NARRATOR",
                      "Resilience is built before the ransom note appears."
                    ]
                  ],
                  "defender": "Measure recovery readiness, not just backup existence. Track lessons to owners and verify the fixes.",
                  "techniques": [
                    "T1486",
                    "T1567.002"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-006",
          "number": "006",
          "title": "Ghost Tenant",
          "subtitle": "The cloud account that never slept",
          "runtime": "5–7 min",
          "threat": "Cloud identity and storage compromise",
          "threatLens": "Cloud-account abuse patterns; fictional composite",
          "basis": "Fictional cloud-tenant incident. Technique labels describe behaviors, not attribution to a named APT group.",
          "summary": "A cloud administrator account accesses a storage location it rarely uses. The SOC follows identity and audit trails before sensitive data leaves the tenant.",
          "hook": "THE DATA ISN’T ON YOUR SERVER. IT’S STILL YOUR RESPONSIBILITY.",
          "tags": [
            "Cloud security",
            "Identity",
            "Data access"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "A tenant after midnight",
                  "setting": "A cloud dashboard shows a privileged account accessing an archive bucket outside its usual working pattern.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "The infrastructure is rented. The responsibility for access is not.",
                  "dialogue": [
                    [
                      "ALEX",
                      "The admin account accessed an archive it never normally touches."
                    ],
                    [
                      "NINA",
                      "Check the source device, session risk, role assignment, and recent sign-in history."
                    ],
                    [
                      "MARCUS",
                      "Confirm the workload owner before changing access."
                    ]
                  ],
                  "defender": "Protect cloud identities with least privilege, strong authentication, device controls, and continuous monitoring.",
                  "techniques": [
                    "T1078.004"
                  ]
                },
                {
                  "number": 2,
                  "title": "The ghost tenant",
                  "setting": "A second alert shows bulk reads from cloud storage. The team checks whether the activity matches a scheduled business process.",
                  "mood": "red",
                  "panel": "cloud",
                  "caption": "High volume is a clue, not a verdict. Context decides whether it is expected.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Who owns this archive? Is there a scheduled export?"
                    ],
                    [
                      "ALEX",
                      "The service owner says no export was planned."
                    ],
                    [
                      "NINA",
                      "Preserve the audit events and investigate the identity and application context."
                    ]
                  ],
                  "defender": "Enable cloud audit logging for object access, use data classification, and alert on unusual access patterns.",
                  "techniques": [
                    "T1530"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "A role too wide",
                  "setting": "The team discovers a cloud role that grants more storage access than its service requires.",
                  "mood": "gold",
                  "panel": "cloud",
                  "caption": "Over-permission turns one compromised identity into a much larger incident.",
                  "dialogue": [
                    [
                      "NINA",
                      "This role can read far more than the workload needs."
                    ],
                    [
                      "MARCUS",
                      "Document the current grants, then coordinate the least-privilege correction."
                    ],
                    [
                      "ALEX",
                      "I’ll search for other identities with the same permission pattern."
                    ]
                  ],
                  "defender": "Review cloud IAM policies, remove standing privileges, and scope service identities to specific resources.",
                  "techniques": [
                    "T1078.004"
                  ]
                },
                {
                  "number": 4,
                  "title": "Follow the audit trail",
                  "setting": "The analysts correlate identity logs, storage access records, and application activity. The timeline narrows to one suspicious session.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "Cloud investigations require joining records that live in different control planes.",
                  "dialogue": [
                    [
                      "ALEX",
                      "The same session appears in identity and object-access logs."
                    ],
                    [
                      "NINA",
                      "That gives us a stronger timeline. Let’s identify the objects and actions, not just count requests."
                    ],
                    [
                      "MARCUS",
                      "Preserve the audit export before retention rolls it off."
                    ]
                  ],
                  "defender": "Centralize cloud audit data, synchronize timestamps, and retain logs long enough for investigation.",
                  "techniques": [
                    "T1530",
                    "T1078.004"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The bucket is not a vault",
                  "setting": "A red route traces a suspicious transfer toward an external cloud storage destination.",
                  "mood": "red",
                  "panel": "cloud",
                  "caption": "A familiar cloud service can be used for normal work—or for data movement.",
                  "dialogue": [
                    [
                      "NINA",
                      "The destination is a known cloud storage provider, but the account and transfer pattern are unusual."
                    ],
                    [
                      "MARCUS",
                      "Confirm ownership and business purpose. Then contain through approved controls."
                    ],
                    [
                      "ALEX",
                      "I’m checking egress policies and the source workload."
                    ]
                  ],
                  "defender": "Use egress controls and data-loss monitoring with context. Approved services still need identity and destination scrutiny.",
                  "techniques": [
                    "T1567.002",
                    "T1530"
                  ]
                },
                {
                  "number": 6,
                  "title": "Revoke the shadow",
                  "setting": "The team disables the exposed session, rotates relevant credentials, reviews app grants, and narrows storage permissions.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "A password reset alone may not invalidate every token, session, or application grant.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Revoke the affected sessions and review tokens and application permissions."
                    ],
                    [
                      "NINA",
                      "We’ve narrowed the role after preserving the evidence."
                    ],
                    [
                      "ALEX",
                      "The unusual reads have stopped."
                    ]
                  ],
                  "defender": "Respond across identities, sessions, service principals, keys, and application grants—not just the user password.",
                  "techniques": [
                    "T1078.004"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "The clean room",
                  "setting": "The cloud owner validates the affected data, checks for unintended sharing, and begins a permission review.",
                  "mood": "gold",
                  "panel": "cloud",
                  "caption": "Containment is followed by data-impact analysis and controlled recovery.",
                  "dialogue": [
                    [
                      "CLOUD OWNER",
                      "We’ve identified the accessed objects and verified the approved share list."
                    ],
                    [
                      "NINA",
                      "Record what was accessed, what was transferred, and what remains uncertain."
                    ],
                    [
                      "MARCUS",
                      "Notify the right stakeholders based on the evidence."
                    ]
                  ],
                  "defender": "Assess data sensitivity, sharing state, exposure, retention, and notification obligations with appropriate teams.",
                  "techniques": [
                    "T1530",
                    "T1567.002"
                  ]
                },
                {
                  "number": 8,
                  "title": "No more invisible tenants",
                  "setting": "The team replaces broad roles with scoped access and adds alerting for unusual data access and new external sharing.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "The cloud is not a hiding place. It is another environment that must be governed.",
                  "dialogue": [
                    [
                      "ALEX",
                      "The new alerts would have caught this earlier."
                    ],
                    [
                      "MARCUS",
                      "Only if someone owns them and acts on them."
                    ],
                    [
                      "NARRATOR",
                      "Cloud security begins with identity, visibility, and deliberate access design."
                    ]
                  ],
                  "defender": "Assign clear ownership for cloud controls, test detections, and review access continuously.",
                  "techniques": [
                    "T1078.004",
                    "T1530"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-007",
          "number": "007",
          "title": "The Quiet Vendor",
          "subtitle": "A trusted relationship turns hostile",
          "runtime": "5–7 min",
          "threat": "Third-party access compromise",
          "threatLens": "Trusted-relationship abuse; fictional composite",
          "basis": "Fictional managed-service-provider scenario. T1199 describes adversary use of trusted third-party relationships; this story does not accuse a real vendor.",
          "summary": "A managed service provider’s account is used in a way the customer did not approve. Marcus and Nina must contain risk without breaking essential support.",
          "hook": "THEY DIDN’T BREAK INTO THE HOUSE. THEY WALKED IN WITH THE CONTRACTOR.",
          "tags": [
            "Third-party risk",
            "Remote access",
            "Least privilege"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "The maintenance window",
                  "setting": "A vendor support session appears during a time when no maintenance is scheduled.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "The vendor is trusted. This session is not yet verified.",
                  "dialogue": [
                    [
                      "ALEX",
                      "The vendor account is active, but there is no change ticket."
                    ],
                    [
                      "MARCUS",
                      "Call the vendor contact using the number in our register—not the session chat."
                    ],
                    [
                      "NINA",
                      "I’ll compare this with the approved access window."
                    ]
                  ],
                  "defender": "Keep a maintained inventory of suppliers, access paths, owners, and approved support windows.",
                  "techniques": [
                    "T1199"
                  ]
                },
                {
                  "number": 2,
                  "title": "A familiar badge",
                  "setting": "A remote access screen displays the vendor’s name and logo. The session arrives from an unfamiliar device.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "A valid third-party identity can still be compromised or misused.",
                  "dialogue": [
                    [
                      "VENDOR LIAISON",
                      "Our engineer says they did not start this session."
                    ],
                    [
                      "MARCUS",
                      "Treat the account as exposed. We need the provider’s incident lead."
                    ],
                    [
                      "ALEX",
                      "I can suspend the session at the gateway under the response plan."
                    ]
                  ],
                  "defender": "Use named accounts, MFA, managed devices, time-bound access, and rapid revocation for suppliers.",
                  "techniques": [
                    "T1199",
                    "T1078"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "The narrow bridge",
                  "setting": "Network diagrams reveal that the support account can reach more systems than its contract requires.",
                  "mood": "gold",
                  "panel": "cloud",
                  "caption": "The risk is not only who holds the account. It is where the account can go.",
                  "dialogue": [
                    [
                      "NINA",
                      "This access path reaches two business segments beyond the service scope."
                    ],
                    [
                      "MARCUS",
                      "We have a design problem. Record the access and identify the business owners."
                    ],
                    [
                      "VENDOR LIAISON",
                      "We can support a narrower jump-host route."
                    ]
                  ],
                  "defender": "Segment supplier access and restrict it to named assets, services, and approved maintenance activities.",
                  "techniques": [
                    "T1199"
                  ]
                },
                {
                  "number": 4,
                  "title": "No blind shutdown",
                  "setting": "A business owner warns that a blanket shutdown could interrupt a critical service. The team selects a scoped containment action.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "Security decisions must account for service dependencies and recovery.",
                  "dialogue": [
                    [
                      "BUSINESS OWNER",
                      "If we shut every vendor route, the warehouse system will fail over."
                    ],
                    [
                      "MARCUS",
                      "Then we isolate the suspicious identity and route while keeping the approved fallback."
                    ],
                    [
                      "NINA",
                      "We’ll verify the fallback is not exposed to the same account."
                    ]
                  ],
                  "defender": "Document vendor-access dependencies and rehearse scoped containment with business continuity owners.",
                  "techniques": [
                    "T1199"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The partner response",
                  "setting": "The provider confirms one engineer’s credential was compromised and begins its own investigation.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "A third-party incident is also your incident when the trust path touches your systems.",
                  "dialogue": [
                    [
                      "PROVIDER LEAD",
                      "We’ve suspended the account and started credential and device review."
                    ],
                    [
                      "MARCUS",
                      "Preserve your logs and share the incident timeline through the agreed secure channel."
                    ],
                    [
                      "NINA",
                      "We’ll share our access evidence and the systems in scope."
                    ]
                  ],
                  "defender": "Define incident notification, log retention, evidence sharing, and access suspension responsibilities.",
                  "techniques": [
                    "T1199"
                  ]
                },
                {
                  "number": 6,
                  "title": "The access review",
                  "setting": "The customer discovers additional dormant vendor accounts and removes access that no longer has an owner.",
                  "mood": "gold",
                  "panel": "cloud",
                  "caption": "The compromise exposed a larger governance issue: access that stayed after the job ended.",
                  "dialogue": [
                    [
                      "ALEX",
                      "There are accounts here for projects that ended last year."
                    ],
                    [
                      "MARCUS",
                      "Every external account needs an owner, purpose, expiry, and review date."
                    ],
                    [
                      "NINA",
                      "Let’s include delegated cloud roles and service accounts too."
                    ]
                  ],
                  "defender": "Review third-party and dormant identities periodically. Remove orphaned accounts and rotate shared secrets.",
                  "techniques": [
                    "T1078"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "Proof before trust",
                  "setting": "The provider supplies evidence of containment. The customer validates the account state and affected-system list independently.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "A vendor statement is valuable. Independent verification is essential.",
                  "dialogue": [
                    [
                      "PROVIDER LEAD",
                      "We believe the account is contained."
                    ],
                    [
                      "MARCUS",
                      "We’ll confirm the session is revoked on our side and validate our logs."
                    ],
                    [
                      "NINA",
                      "Then we can agree on a controlled restoration path."
                    ]
                  ],
                  "defender": "Validate external containment against your own telemetry. Do not rely on assurance statements alone.",
                  "techniques": [
                    "T1199"
                  ]
                },
                {
                  "number": 8,
                  "title": "The contract changes",
                  "setting": "The teams update the access model: just-in-time support, named accounts, approval tickets, and session recording where appropriate.",
                  "mood": "gold",
                  "panel": "cloud",
                  "caption": "The vendor relationship survives. The old access model does not.",
                  "dialogue": [
                    [
                      "BUSINESS OWNER",
                      "We still need the provider. We just need safer access."
                    ],
                    [
                      "MARCUS",
                      "Trust is not unlimited access. Trust is a control you keep checking."
                    ],
                    [
                      "NARRATOR",
                      "The quietest door is often the one nobody remembers to lock."
                    ]
                  ],
                  "defender": "Treat third-party access as a living security boundary with measurable controls and regular reviews.",
                  "techniques": [
                    "T1199"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "file-008",
          "number": "008",
          "title": "The Last Beacon",
          "subtitle": "The season finale",
          "runtime": "7–8 min",
          "threat": "Multi-stage intrusion and coordinated defense",
          "threatLens": "Fictional composite; season-long character arc",
          "basis": "Entirely fictional finale that combines defensive lessons from the prior episodes. It does not attribute the incidents in this season to one real-world threat group.",
          "summary": "A new signal appears in an environment the team thought it understood. The Phantom returns, but the defenders now have a better map, better telemetry, and a better plan.",
          "hook": "THE PHANTOM LEFT A SIGNAL. THE TEAM BUILT A MAP.",
          "tags": [
            "Threat hunting",
            "Incident coordination",
            "Resilience"
          ],
          "pages": [
            {
              "scenes": [
                {
                  "number": 1,
                  "title": "The beacon returns",
                  "setting": "A single outbound indicator appears in a quiet segment of the network. Marcus recognizes the pattern from File 001—but refuses to jump to conclusions.",
                  "mood": "red",
                  "panel": "soc",
                  "caption": "The team has seen fragments of this story before. Now they have to prove whether the fragments connect.",
                  "dialogue": [
                    [
                      "ALEX",
                      "Same destination family as the old case?"
                    ],
                    [
                      "MARCUS",
                      "Similar is not identical. Preserve the event and compare the behavior."
                    ],
                    [
                      "NINA",
                      "I’ll correlate identity, endpoint, supplier, and cloud telemetry."
                    ]
                  ],
                  "defender": "Use threat hunting to test hypotheses across data sources. Similar indicators alone do not prove common attribution.",
                  "techniques": [
                    "T1078"
                  ]
                },
                {
                  "number": 2,
                  "title": "The Atlas board",
                  "setting": "Nina lays out the season’s cases: build pipeline, recruiter lure, OT access, partner identity, ransomware, cloud storage, and vendor sessions.",
                  "mood": "gold",
                  "panel": "ransom",
                  "caption": "Different incidents. Different actors may be involved. Repeated control failures create familiar opportunities.",
                  "dialogue": [
                    [
                      "NINA",
                      "These cases do not prove one operator. They reveal patterns in our exposure."
                    ],
                    [
                      "MARCUS",
                      "Then our defense must cover the pattern, not chase a single villain."
                    ],
                    [
                      "ALEX",
                      "I’ve mapped the shared identity and access dependencies."
                    ]
                  ],
                  "defender": "Build an attack-surface map across suppliers, identity, endpoints, cloud, and OT. Avoid conflating unrelated incidents.",
                  "techniques": [
                    "T1195.002",
                    "T1199"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 3,
                  "title": "A new route",
                  "setting": "The team identifies a dormant build runner with a stale access path. It is isolated for validation, not assumed compromised.",
                  "mood": "blue",
                  "panel": "server",
                  "caption": "The beacon points to a control gap. The team still needs evidence before declaring an intrusion.",
                  "dialogue": [
                    [
                      "ALEX",
                      "This runner has not been used in months, but it still has a broad service identity."
                    ],
                    [
                      "MARCUS",
                      "Disable what is no longer needed under change control. Preserve its state first."
                    ],
                    [
                      "NINA",
                      "I’m checking whether the identity appears in the new beacon timeline."
                    ]
                  ],
                  "defender": "Inventory build agents and service identities. Remove stale access and keep build provenance auditable.",
                  "techniques": [
                    "T1195.002",
                    "T1078"
                  ]
                },
                {
                  "number": 4,
                  "title": "The Phantom speaks",
                  "setting": "A message appears on an isolated analysis screen. The Phantom claims the team is reacting to old clues.",
                  "mood": "red",
                  "panel": "phish",
                  "caption": "The villain wants the defenders to confuse confidence with certainty.",
                  "dialogue": [
                    [
                      "PHANTOM",
                      "You learned to lock the doors. You never learned who holds the keys."
                    ],
                    [
                      "MARCUS",
                      "We stopped trusting appearances. We verify the identity, the device, and the action."
                    ],
                    [
                      "NINA",
                      "And we keep evidence separate from the story he wants us to believe."
                    ]
                  ],
                  "defender": "Treat adversary messages as untrusted data. Do not let provocation override incident procedures.",
                  "techniques": []
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 5,
                  "title": "The coordinated response",
                  "setting": "Marcus assigns parallel workstreams: identity, build systems, cloud, endpoint, and business continuity. Each lead has an owner and an evidence trail.",
                  "mood": "blue",
                  "panel": "cloud",
                  "caption": "The SOC’s strongest weapon is coordinated visibility, not a dramatic red button.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Nina owns threat intelligence. Alex owns endpoint and identity timelines. I’ll coordinate containment and business leads."
                    ],
                    [
                      "ALEX",
                      "Every action gets a timestamp and an owner."
                    ],
                    [
                      "NINA",
                      "Every conclusion gets a confidence level."
                    ]
                  ],
                  "defender": "Use clear incident roles, evidence handling, communications, and cross-domain telemetry.",
                  "techniques": []
                },
                {
                  "number": 6,
                  "title": "No single point of failure",
                  "setting": "A suspicious service identity is revoked, the affected build runner is isolated, and the team validates that essential services remain available.",
                  "mood": "gold",
                  "panel": "phish",
                  "caption": "The defenders make targeted changes based on evidence and rehearsed fallback plans.",
                  "dialogue": [
                    [
                      "MARCUS",
                      "Revoke the affected identity and isolate the runner. Keep the recovery path clean."
                    ],
                    [
                      "ALEX",
                      "The service owner confirms the fallback is healthy."
                    ],
                    [
                      "NINA",
                      "The beacon has stopped. We continue monitoring for recurrence."
                    ]
                  ],
                  "defender": "Contain at the identity and host level, verify business continuity, and continue monitoring after the initial alert stops.",
                  "techniques": [
                    "T1078",
                    "T1059.001"
                  ]
                }
              ]
            },
            {
              "scenes": [
                {
                  "number": 7,
                  "title": "The proof",
                  "setting": "The team compares the new case with the prior episodes. They find recurring weaknesses but no evidence to attribute every incident to the same operator.",
                  "mood": "blue",
                  "panel": "soc",
                  "caption": "A mature team is willing to say what it does not know.",
                  "dialogue": [
                    [
                      "NINA",
                      "We can demonstrate the access-control gaps. We cannot prove the same actor was behind every case."
                    ],
                    [
                      "MARCUS",
                      "That’s the report. Evidence first."
                    ],
                    [
                      "ALEX",
                      "The fixes have owners and deadlines."
                    ]
                  ],
                  "defender": "Report evidence, confidence, impact, and remaining unknowns. Do not overstate actor attribution.",
                  "techniques": []
                },
                {
                  "number": 8,
                  "title": "To be continued",
                  "setting": "The SOC watches the global map. The Phantom’s red signal is gone, but an unknown new case file lands on the desk.",
                  "mood": "gold",
                  "panel": "soc",
                  "caption": "Season One closes with a victory earned through preparation. The next threat will test what the team has learned.",
                  "dialogue": [
                    [
                      "PHANTOM (VOICE)",
                      "You stopped this move. The game is bigger than one board."
                    ],
                    [
                      "MARCUS",
                      "Then we keep learning."
                    ],
                    [
                      "NARRATOR",
                      "Every attack has a story. Every defender has a mission. End of Season One."
                    ]
                  ],
                  "defender": "Turn lessons into funded improvements, tabletop exercises, verified detections, and recovery tests.",
                  "techniques": []
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
