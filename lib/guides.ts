import { symbols } from "@/lib/symbols";

export type SymbolGuide = {
  pageSlug: string;
  symbolSlug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  summary: string;
  colorText: string;
  canDriveText: string;
  urgency: string;
  sections: Array<{ title: string; body?: string; items?: string[]; ordered?: boolean }>;
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ href: string; label: string }>;
};

export const guides: SymbolGuide[] = [
  {
    pageSlug: "check-engine-light",
    symbolSlug: "check-engine-light",
    title: "Check Engine Light Meaning — Flashing vs Steady, Codes, and How Far to Drive",
    metaDescription:
      "Check engine light meaning: steady vs flashing MIL, common P-codes (P0300, P0420, P0171), how far you can drive if the car feels normal, and what to do when traction control comes on too.",
    eyebrow: "Engine warning",
    h1: "Check Engine Light Meaning",
    summary:
      "The check engine light — also called the engine management light, MIL, or malfunction indicator lamp — means the engine or emissions system stored a fault. A steady amber or yellow light is usually less urgent than a flashing one, but you should scan codes and repair soon rather than ignore it for weeks.",
    colorText: "Amber or yellow",
    canDriveText: "Usually, if steady and normal",
    urgency: "Inspect soon",
    sections: [
      {
        title: "What it means",
        body:
          "The check engine light is an amber or yellow engine-outline symbol on most dashboards. It turns on when the powertrain control module detects a problem in fuel, ignition, emissions, or related sensors. The car may still drive normally — the light is a warning that something failed a self-test or is out of range, not always an immediate breakdown. A stored OBD-II diagnostic trouble code (DTC) usually points to the system that triggered it."
      },
      {
        title: "Flashing vs steady check engine light",
        body:
          "A steady check engine light means a fault is stored. It could be minor (loose fuel cap, EVAP leak) or serious (catalyst damage, ongoing misfire history) — you cannot tell from the light alone. A flashing check engine light is more urgent on most gasoline cars: it often indicates an active misfire dumping unburned fuel into the exhaust, which can overheat the catalytic converter within minutes. Ease off the throttle, avoid hard acceleration, and get scanned the same day if the light flashes. Diesel vehicles sometimes use a flashing MIL for different faults; check your owner's manual if you drive a diesel."
      },
      {
        title: "How far can you drive with the check engine light on?",
        body:
          "There is no fixed mileage. If the light is steady and the car runs smoothly with no shaking, overheating, fuel smell, or power loss, many drivers reach a shop or parts store within a few days or roughly 50–100 miles — but repair should not wait weeks. A flashing light, repeated stalling, or any red warning (oil, temperature, brake) means stop driving as soon as safe and arrange a scan or tow. Continuing cross-country or ignoring a steady light for months can waste fuel, fail emissions tests, and turn a small sensor fault into an expensive catalytic converter replacement."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Note whether the light is steady or flashing, and whether traction control or another warning appeared at the same time.",
          "Tighten the fuel cap until it clicks (if your car has one), then drive 3–10 normal trips to see if the light clears.",
          "Avoid hard acceleration, towing, and high RPM until you know the code.",
          "Read OBD-II codes — many AutoZone and O'Reilly stores in the US scan free; a basic reader costs about $20–$40.",
          "Write down every P-code and search it with your make, model, and year before replacing parts."
        ]
      },
      {
        title: "Common OBD-II codes (starting points, not a diagnosis)",
        body:
          "Codes tell you which system failed a test, not always which part to replace. These appear frequently on gasoline cars:",
        items: [
          "P0300 — random/multiple cylinder misfire (flashing MIL often relates to active misfire)",
          "P0301–P0306 — misfire on a specific cylinder (coil, plug, injector, compression on that cylinder)",
          "P0420 / P0430 — catalytic converter efficiency below threshold (often follows long-term misfire or oil consumption)",
          "P0171 / P0174 — system too lean (vacuum leak, MAF fault, fuel delivery, or unmetered air)",
          "P0442 / P0455 / P0456 — evaporative emissions leak (fuel cap, purge valve, or small hose leak)",
          "P0130–P0161 — oxygen sensor heater or circuit faults (sensor, wiring, or exhaust leak upstream)"
        ]
      },
      {
        title: "Common causes",
        items: [
          "Loose, missing, or cracked fuel cap",
          "Ignition coil, spark plug, or injector misfire",
          "Oxygen sensor or air-fuel ratio sensor fault",
          "Mass airflow (MAF) sensor dirty or failed",
          "EVAP purge valve or leak in the fuel vapor system",
          "Catalytic converter efficiency problem after long-term faults",
          "Aftermarket parts or recent battery disconnect (temporary codes until cleared)"
        ]
      },
      {
        title: "Check engine and traction control light together",
        body:
          "When the check engine light and traction control (or stability) light come on at the same time, the engine fault often disabled traction aids — not two unrelated failures. Scan engine codes first. Fixing a misfire, sensor, or emissions problem frequently clears the traction light without a separate repair. If both lights appeared right after a weak crank or battery work, also check charging voltage and ground connections before replacing stability modules."
      },
      {
        title: "When to stop driving",
        body:
          "Stop or tow if the check engine light is flashing, the car shakes or loses power, you smell raw fuel, coolant temperature rises, oil pressure warning appears, or the exhaust smells strongly of sulfur. A steady light alone rarely means pull over immediately — but it does mean scan and schedule repair, not months of delay."
      }
    ],
    faqs: [
      {
        question: "Is a flashing check engine light worse than a solid one?",
        answer:
          "Yes on most gasoline cars. Flashing usually means an active misfire that can damage the catalytic converter quickly. A solid light still needs a scan, but you typically have more time to reach a shop if the car drives normally."
      },
      {
        question: "How far can I drive with a steady check engine light?",
        answer:
          "If the car feels normal, many people drive to a scanner or shop within a few days or about 50–100 miles. There is no manufacturer-approved mileage limit — avoid highway trips, towing, and weeks of delay. Flashing, shaking, or smell of fuel means stop sooner."
      },
      {
        question: "Is a steady check engine light safe?",
        answer:
          "Often yes for a short period if driving feels normal, but the fault can waste fuel, increase emissions, and stress the catalytic converter over time. Scan codes and repair within days, not months."
      },
      {
        question: "Can a loose fuel cap cause the check engine light?",
        answer:
          "Yes. A loose or damaged cap can set EVAP leak codes (such as P0442 or P0455). Tighten the cap, then allow several drive cycles — sometimes 50–100 miles — for the light to clear on its own."
      },
      {
        question: "Why did check engine and traction control come on together?",
        answer:
          "Engine or transmission faults often disable traction and stability control until the problem is fixed. Scan the check engine codes first; resolving the powertrain fault usually clears the traction light."
      },
      {
        question: "Will the check engine light clear itself?",
        answer:
          "Sometimes, if the fault was temporary (for example a loose cap that was tightened). If the underlying problem remains, the light returns after the computer runs the same test again — usually within a few drive cycles."
      },
      {
        question: "Where can I get check engine codes read for free?",
        answer:
          "In the US, AutoZone and O'Reilly Auto Parts commonly offer free OBD-II scans in store. Write down the exact P-code; it is a starting point for diagnosis, not a parts list."
      }
    ],
    related: [
      { href: "/scenarios/flashing-check-engine/", label: "Flashing check engine light" },
      { href: "/symbols/traction-control-light/", label: "Traction Control Light" },
      { href: "/symbols/oil-pressure-warning-light/", label: "Oil Pressure Warning" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "oil-pressure-warning-light",
    symbolSlug: "oil-pressure-warning",
    title: "Oil Pressure Light Meaning — Red Oil Can (Stop Even If Dipstick Is Full)",
    metaDescription:
      "Red oil-can / oil pressure light on while driving? Stop safely — pressure ≠ dipstick level. Causes when oil looks full, sensor vs real low pressure, and what to check first.",
    eyebrow: "Red engine warning",
    h1: "Oil Pressure Light Meaning",
    summary:
      "The oil pressure warning light — also called the oil pressure indicator light — is red on most vehicles and shows an oil-can or genie-lamp symbol on the dashboard. It means engine oil pressure may be too low, not simply that an oil change is due. A full dipstick does not clear the warning — pressure and level are different — and low pressure can damage the engine within minutes.",
    colorText: "Red",
    canDriveText: "No. Stop safely.",
    urgency: "High",
    sections: [
      {
        title: "What it means",
        body:
          "The oil pressure light — often called the oil sign in a car, the oil can dashboard light, or the oil can dash light — usually shows a red oil-can or dripping-oil icon. It warns that oil pressure may be too low to protect moving engine parts. It is not the same as a yellow low-oil-level reminder on some VW/Audi models, and it is not the same as a transmission oil pressure warning on automatic vehicles."
      },
      {
        title: "What color is the oil pressure light?",
        body:
          "On most cars sold in the US and UK, the engine oil pressure warning is red because low oil pressure is a stop-now fault. A few manufacturers use amber or yellow for a low oil level reminder — that is a different warning from red oil pressure. If your dashboard shows a red oil-can symbol while driving, treat it as urgent regardless of brand."
      },
      {
        title: "Engine oil pressure vs transmission oil pressure",
        body:
          "Engine oil pressure and transmission oil pressure are separate systems with different symbols. The engine warning is usually a red oil can and relates to lubrication inside the engine. A transmission oil pressure warning — more common on automatic trucks and some SUVs — may show a gear icon, the word AT, OIL, or a thermometer combined with a gear, and it means the automatic gearbox has low line pressure. If you searched for a transmission oil pressure symbol, confirm whether the icon includes a gear or transmission label; a plain oil can almost always means engine oil pressure."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Pull over safely and turn off the engine.",
          "Wait a few minutes, then check the oil level if your vehicle has a dipstick.",
          "Look for obvious oil leaks under the car.",
          "Do not keep driving if the light remains on after topping up with the correct oil."
        ]
      },
      {
        title: "Oil pressure light on but dipstick is full",
        body:
          "A full dipstick means oil quantity in the pan looks OK — it does not prove oil pressure is OK. The red oil-can light measures (or switches on) gallery pressure. Common causes when level looks fine: failing oil pump or pickup screen, wrong viscosity / very thin hot oil, worn bearings that bleed pressure, or a faulty pressure sender (prove with a mechanical gauge). Do not keep driving just because the stick looks full. If the light returns after a restart, tow and verify real pressure before assuming “just a sensor.” This is also not the amber low-oil-level reminder on some European cars."
      },
      {
        title: "Flickering vs steady oil pressure light",
        body:
          "A steady red oil-can light while the engine is running is the most urgent pattern — treat it as low pressure until a mechanic proves otherwise. Flickering or intermittent oil light often means pressure is hovering near the switch threshold: marginal oil level (sloshing on turns), a failing pressure sender, wiring that opens and closes, or a pump/pickup that cavitates under certain loads. Flickering is not \"safer\" than steady — it can worsen into a solid light as level drops or the fault progresses. If you also hear ticking or knocking when it flickers, shut off immediately."
      },
      {
        title: "Oil pressure light at idle",
        body:
          "Pressure is lowest at idle and rises with RPM. A light that comes on only at idle and clears when you rev the engine can still mean real low pressure (worn pump, thin oil, worn bearings) or a sender that trips too early. Do not keep idling in traffic hoping it clears. Check level and viscosity first; if the light returns at idle with oil level OK, have actual pressure verified with a mechanical gauge before blaming the sensor."
      },
      {
        title: "Common causes",
        items: [
          "Low engine oil level",
          "Oil leak or severe oil consumption",
          "Faulty oil pressure sensor / sending unit",
          "Wrong oil viscosity (too thin for climate or engine)",
          "Blocked oil pickup or filter",
          "Oil pump or internal engine problem (worn bearings)"
        ]
      },
      {
        title: "Sensor fault vs real low pressure",
        body:
          "A bad oil pressure switch or sender can turn the light on with normal pressure — but you cannot tell from the dash alone. The safe sequence is always: stop, check level, look for leaks, then verify real pressure with a mechanical gauge at the engine port. If the gauge reads normal while the dash light stays on, replace the sender/wiring. If the gauge reads low, do not drive — diagnose pump, pickup, filter, or internal wear. Guessing \"it's just the sensor\" is how engines get destroyed."
      },
      {
        title: "When it is most serious",
        body:
          "Stop immediately if the oil light appears with engine knocking, ticking, burning smell, smoke, or loss of power. Continuing to drive can turn a small leak or low oil level into major engine damage."
      }
    ],
    faqs: [
      {
        question: "Which symbol warns that there is something wrong with your oil pressure?",
        answer:
          "The red oil-can (or dripping-oil / genie-lamp) icon on the dashboard. That is the engine oil pressure warning — not the amber fuel-pump icon and not a yellow oil-level reminder on some cars. When the red oil-can light comes on while driving, pull over, shut off the engine, and check oil level before continuing. On a dashboard symbol chart, look for the oil can in red."
      },
      {
        question: "What does it mean when the oil pressure light is on but the dipstick is full?",
        answer:
          "Dipstick level and oil pressure are different. A full stick means quantity looks OK; the red oil-can light means measured pressure may still be too low (pump, pickup, thin oil, worn bearings) or the sender is faulty. Stop safely, shut off, then verify real pressure with a mechanical gauge before assuming it is only a sensor — do not limp many miles because the stick looks fine."
      },
      {
        question: "What does the oil pressure light mean?",
        answer:
          "It means engine oil pressure may be too low to lubricate moving parts safely. On most dashboards the symbol is a red oil can or dripping-oil icon. Pull over, turn off the engine, and check the oil level — do not keep driving if the light stays on."
      },
      {
        question: "What is the oil can light on the dashboard?",
        answer:
          "The oil can dashboard light — sometimes called the oil can dash light — is usually the engine oil pressure warning. It looks like a small oil can or genie lamp, often red. When it comes on while driving, stop safely and check oil level before continuing."
      },
      {
        question: "Is it safe to keep driving with the oil pressure light on?",
        answer:
          "No. Treat a red oil pressure / oil can light as stop when safe, not limp home. Low pressure can damage bearings within minutes, especially at higher RPM. If you literally cannot stop this second (no shoulder), lower RPM, avoid hills and highway speed, reach the nearest safe pull-off, then shut off — every extra mile is a gamble. Arrange towing rather than driving to a shop with the light on."
      },
      {
        question: "Why does the oil pressure light come on at idle but go off when I rev?",
        answer:
          "Oil pressure is lowest at idle. That pattern can mean worn bearings or pump, oil that is too thin, low level that the pickup only loses at idle, or a sender that trips near the threshold. Check the dipstick first. If level is OK and the light still returns at idle, have a shop read real pressure with a mechanical gauge — do not assume it is only a sensor."
      },
      {
        question: "What does a flickering or intermittent oil light mean?",
        answer:
          "Flickering usually means pressure or the sender signal is right at the switch point. Common causes: oil level low enough that the pickup gulps air on turns or hills, a failing pressure switch, loose wiring, or early pump/pickup trouble. Stop and check level. Flickering that becomes a solid light, or appears with knocking/ticking, means shut off immediately."
      },
      {
        question: "Can a bad oil pressure sensor cause the light to stay on?",
        answer:
          "Yes — a failed sender or switch can illuminate the light with normal oil pressure. You only know after checking oil level and confirming real pressure with a mechanical gauge. If the gauge is normal and the dash light stays on, replace the sensor/wiring. If the gauge is low, the problem is mechanical, not the bulb circuit."
      },
      {
        question: "Is the oil leak sign on the dashboard the same as the oil pressure light?",
        answer:
          "Not always. A red oil-can symbol while driving is usually the oil pressure warning, which can appear because of a leak, low oil level, or a sensor fault. Some cars use a separate low-oil-level reminder (often yellow) that is not the same as red oil pressure. If you see oil under the car or the red oil-can light stays on, treat it as urgent and stop driving."
      },
      {
        question: "Is the oil gauge on the dashboard the same as the oil pressure light?",
        answer:
          "Not on most cars. An oil gauge (needle or bar showing pressure or level while driving) is a live reading; the red oil-can warning light is a separate alert that oil pressure may be too low. Some dashboards show both — a gauge you watch normally and a red oil-can symbol that means stop now. If you searched for car oil light meaning or an oil pressure gauge symbol, check whether you see a steady red icon (warning light) or a moving gauge needle; the warning light is the urgent one."
      },
      {
        question: "What color is the oil pressure light?",
        answer:
          "Red on most cars. Red means stop safely and check the engine — low oil pressure can cause damage within minutes. Amber or yellow oil-can icons on some vehicles mean low oil level, not low pressure; check your owner's manual if the color is not red."
      },
      {
        question: "What is the oil sign in a car?",
        answer:
          "The oil sign is usually a red oil-can or genie-lamp icon on the dashboard. It is the engine oil pressure warning light. When it comes on while driving, pull over, turn off the engine, and check the oil level before continuing."
      },
      {
        question: "Is the transmission oil pressure symbol the same as the engine oil light?",
        answer:
          "No. Engine oil pressure uses an oil-can symbol and protects the engine. Transmission oil pressure warnings — mainly on automatics — often include a gear, AT, or OIL label and relate to gearbox hydraulic pressure. A plain red oil can almost always means engine oil pressure, not transmission."
      },
      {
        question: "Is oil pressure the same as oil level?",
        answer:
          "No. Low oil level can cause low pressure, but a pressure warning can also come from pump, sensor, or internal engine problems. Some cars have a separate yellow low-oil-level light — that is not the same as the red oil pressure warning."
      },
      {
        question: "Is the oil change light the same as the oil pressure light?",
        answer:
          "No. An oil change reminder or oil life monitor (often amber, sometimes a wrench or message) means scheduled maintenance is due — you can usually keep driving and book a service. The oil pressure warning (usually a red oil can while driving) means lubrication pressure may be too low and can damage the engine within minutes. Some VW/Audi models use a yellow oil-can icon for low oil level — that is still not the same as red oil pressure. Check color, whether the icon appears while driving, and your owner's manual."
      },
      {
        question: "Can I drive to a workshop?",
        answer:
          "Not if the red oil pressure warning stays on. Arrange help or towing rather than driving with low oil pressure. A short crawl to the shoulder after checking level is different from a multi-mile trip to a garage with the light on."
      }
    ],
    related: [
      { href: "/symbols/oil-level-low-warning-light/", label: "Low Oil Level Warning" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/symbols/battery-warning-light/", label: "Battery Warning Light" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "battery-warning-light",
    symbolSlug: "battery-warning-light",
    title: "Battery Warning Light Meaning — Charging System and Flickering Dash Lights",
    metaDescription:
      "Battery light on while driving? Learn what the red battery symbol means, why multiple dashboard lights can flash at startup, how long you can drive, and what to check first.",
    eyebrow: "Electrical warning",
    h1: "Battery Warning Light Meaning",
    summary:
      "The battery warning light — a red battery symbol on most dashboards — usually means the charging system is not keeping the battery powered. Despite the name, the alternator, drive belt, wiring, or connections are often the real issue. Low voltage can also trigger other warnings at startup, such as power steering, ABS, traction control, or TPMS.",
    colorText: "Red",
    canDriveText: "Short distance only",
    urgency: "High",
    sections: [
      {
        title: "What it means",
        body:
          "The battery warning light indicates a charging-system problem, not always a dead battery. While the engine runs, the alternator should supply power and maintain roughly 13.5–14.5 volts at the battery on many gasoline cars. If voltage drops, the red battery icon may come on — and on modern cars, low voltage during cranking or while driving can also store communication faults that light TPMS, check engine, traction control, or electric power steering warnings at the same time."
      },
      {
        title: "Multiple lights at startup or when the engine starts",
        body:
          "A cluster of amber lights that appear for a few seconds when you turn the key — battery, check engine, traction control, TPMS, power steering — is often a voltage dip during cranking, not five separate failures. The starter draws heavy current; a weak battery, bad ground, loose terminal, or failing alternator can drag system voltage down enough to set temporary warnings. If all lights go out after the engine is running and the car drives normally, note whether the battery symbol flickers at idle or returns while driving — that pattern still deserves a charging-system test."
      },
      {
        title: "Flickering dashboard lights while driving",
        body:
          "Lights that flicker or pulse while driving — but look stable at idle — often point to a loose or corroded connection, failing alternator under load, or a slipping belt rather than random module failures. Wiggle-test battery terminals and the main engine ground strap while watching voltage if it is safe to do so. A refurbished or low-quality alternator can pass a quick bench test yet drop output when hot or when headlights, blower, and rear defroster are on."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Turn off heated seats, rear defroster, and high beams to reduce electrical load.",
          "Avoid shutting off the engine in an unsafe place — a weak charging system may not restart.",
          "With the engine running, check whether headlights brighten slightly when you rev — dim lights at idle that brighten with RPM can mean alternator or belt trouble.",
          "Inspect the drive belt for glazing, cracks, or slipping; look for corrosion on battery terminals.",
          "Ask for a loaded charging-system test (voltage with headlights and blower on), not only a quick alternator lamp check."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Failing alternator or voltage regulator",
          "Loose, corroded, or damaged battery terminals",
          "Weak or old battery that cannot hold load",
          "Broken, glazed, or slipping serpentine belt",
          "Bad engine or body ground strap",
          "Charging circuit fuse or wiring fault",
          "Recent battery disconnect leaving stored U-codes until cleared"
        ]
      },
      {
        title: "How long can you drive with the battery light on?",
        body:
          "There is no safe fixed distance. The car may run on battery alone for minutes to under an hour depending on load, battery condition, and whether the alternator is completely dead or weak. If the light stays on while driving, head toward a shop or safe place to stop — do not plan a long trip. If steering becomes heavy, lights dim severely, or warnings multiply, pull over as soon as safe."
      },
      {
        title: "When to stop driving",
        body:
          "Stop safely if the battery light stays on with dimming headlights, heavy steering, burning rubber smell from a slipping belt, overheating, or multiple red warnings. A charging failure can leave you stranded without warning once the battery is drained."
      }
    ],
    faqs: [
      {
        question: "What does the battery light mean on a car?",
        answer:
          "The red battery symbol on your dashboard is a charging-system warning, not a simple \"replace the battery\" message. With the engine running, the alternator should hold roughly 13.5–14.5 volts at the battery. When voltage drops — from a weak alternator, slipping belt, bad ground, or corroded terminals — the light comes on. On modern cars, low voltage can also trigger TPMS, traction control, or power steering warnings at the same time. Test charging under load (headlights and blower on), not only at idle."
      },
      {
        question: "What does a battery warning light mean while driving?",
        answer:
          "A battery warning light that appears or flickers while driving means the charging system is not keeping voltage high enough. Common causes include a failing alternator, loose battery terminals, a glazed or slipping serpentine belt, or a weak battery that cannot support electrical load. If the light stays on, dim your loads (A/C, heated seats) and head for a shop — the engine can stall once the battery drains. A light that clears only when you rev the engine often points to alternator or belt trouble at low RPM."
      },
      {
        question: "Why is the battery light on at idle but goes out when I rev the engine?",
        answer:
          "That pattern often means the alternator or belt is not making enough output at low RPM, or a connection is marginal until higher engine speed. Check belt condition and tension, battery terminals, and main grounds, then measure charging voltage at idle versus ~2,000 RPM with headlights and blower on. Do not ignore it — the light may stay on longer as the alternator worsens."
      },
      {
        question: "Does the battery light mean I need a new battery?",
        answer:
          "Not always. Test the charging system first. A good battery with a failed alternator can still trigger the light. Conversely, a weak battery can overload a marginal alternator. Many shops test both together."
      },
      {
        question: "Why did power steering get heavy when the battery light came on?",
        answer:
          "Electric power steering needs stable voltage. Low charging voltage — especially during startup or with a failing alternator — can reduce assist or store a fault until voltage recovers. Fix charging and grounds before replacing steering components."
      },
      {
        question: "Why did several warning lights come on when I started the car?",
        answer:
          "Low system voltage during cranking is a common cause on 2010+ vehicles. TPMS, check engine, traction, ABS, and EPS can all set communication or low-voltage codes together. If lights clear after startup, still test battery, terminals, belt, and alternator output under load."
      },
      {
        question: "Can a bad alternator cause the check engine light?",
        answer:
          "Yes. Low or unstable voltage can set powertrain and network codes. Scan codes — U-codes often indicate communication or voltage issues. Repair charging first; other lights may clear without separate repairs."
      },
      {
        question: "What voltage should I see with the engine running?",
        answer:
          "Many gasoline cars show about 13.5–14.5 volts at the battery with accessories off. Significantly lower — or voltage that collapses when you turn on headlights and blower — suggests charging trouble. Exact specs vary by vehicle; use your repair manual as the authority."
      },
      {
        question: "I just replaced the battery and alternator but the light is still on — why?",
        answer:
          "Check belt tension and alignment, terminal tightness, ground straps, and whether a refurbished alternator performs under load when hot. Also clear stored codes after major electrical work — some warnings linger until a drive cycle or scan tool reset after the root cause is fixed."
      }
    ],
    related: [
      { href: "/scenarios/lights-on-at-startup/", label: "Multiple lights at startup" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" },
      { href: "/symbols/power-steering-warning-light/", label: "Power Steering Warning" },
      { href: "/symbols/traction-control-light/", label: "Traction Control Light" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" }
    ]
  },
  {
    pageSlug: "brake-warning-light",
    symbolSlug: "brake-warning-light",
    title: "Which Symbol Warns Brake Problems? Red Circle With ! (BRAKE) Meaning",
    metaDescription:
      "Which symbol warns something is wrong with your brakes (or “breaks”)? The red circle with ! or BRAKE text — parking brake, low fluid, or hydraulic fault; not ABS or TPMS.",
    eyebrow: "Brake system warning",
    h1: "Brake Warning Light Meaning",
    summary:
      "The brake warning light — often a red circle with an exclamation mark, or the word BRAKE — can mean the parking brake is on, brake fluid is low, or the brake system needs attention. Because brakes are safety-critical, treat this warning carefully.",
    colorText: "Red",
    canDriveText: "Only after checks",
    urgency: "High",
    sections: [
      {
        title: "What it means",
        body:
          "A red brake system warning light may show an exclamation mark inside a circle (sometimes with brackets), the word BRAKE, or both. It can be simple, such as the parking brake being applied, or serious, such as low brake fluid or a hydraulic brake fault. Drivers often search for it as a brake system warning light or exclamation mark on the dash — those phrases usually point to this red brake warning, not the amber ABS light alone."
      },
      {
        title: "Which symbol warns that there is something wrong with your brakes?",
        body:
          "The main brake system warning is usually a red circle with an exclamation mark in the center — the ISO brake symbol — or the word BRAKE in red. That icon means the parking brake may be on, brake fluid may be low, or the hydraulic brake system needs attention. It is not the amber ABS letters (anti-lock only) and not the horseshoe/U-shape TPMS tire-pressure icon. On symbol charts, look for the red circle-with-! or BRAKE text when the question asks which dashboard symbol warns of a brake problem."
      },
      {
        title: "Circle with exclamation mark / BRAKE text",
        body:
          "On many cars the icon is a circle with ! in the center (ISO brake symbol). Others spell BRAKE in red. Either way, start by confirming the parking brake / handbrake is fully released. If the light stays on with the parking brake off, check brake fluid when safe and note pedal feel before deciding whether to drive."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Check that the parking brake or handbrake is fully released.",
          "Check brake fluid level if it is safe and you know where the reservoir is.",
          "Do not drive if the brake pedal feels soft, sinks to the floor, or braking distance feels longer.",
          "Get the brake system inspected if the light stays on after releasing the parking brake."
        ]
      },
      {
        title: "Soft pedal or longer stopping distance",
        body:
          "If the red brake light is on and the pedal feels spongy, sinks, or you need more distance to stop, treat it as a possible hydraulic leak or air in the lines — not a cosmetic lamp. Pull over safely and arrange a tow or inspection. Do not \"test\" hard stops on public roads hoping the feel improves."
      },
      {
        title: "Common causes",
        items: [
          "Parking brake engaged",
          "Low brake fluid",
          "Brake fluid leak",
          "Worn brake pads on some vehicles",
          "Brake switch, sensor, or hydraulic system fault"
        ]
      },
      {
        title: "Brake light vs ABS light",
        body:
          "An amber ABS light often means anti-lock braking may be unavailable, while normal braking may still work. A red brake warning is more urgent because it can involve the main braking system. If both ABS and brake warning lights are on together, inspect the car before continuing — shared sensors, low fluid, or hydraulic issues can light both."
      },
      {
        title: "Brake warning vs TPMS horseshoe symbol",
        body:
          "The horseshoe or U-shape icon with an exclamation mark is usually TPMS (tire pressure), not the brake system. The brake warning is a full circle with ! or the word BRAKE in red. If you searched emergency brake symbol or horseshoe sign in car, check color and shape: amber horseshoe = tires; red circle-with-! = brakes."
      },
      {
        title: "Brake warning light still on after new pads or rotors",
        body:
          "Replacing pads and rotors often does not clear a red brake warning by itself. New pads let caliper pistons retract farther, which can drop the reservoir level below the float sensor — top up with the correct DOT fluid to the Max mark if low. Air left in the lines after service can trip a pressure-differential switch (soft pedal is a clue). Also confirm the parking-brake switch is fully released and any pad-wear sensor plugs were reconnected. If the pedal feels normal and fluid is correct but the light stays on, scan for brake/ABS codes rather than guessing."
      },
      {
        title: "Brake light on but parking brake is off",
        body:
          "If the red circle-with-! or BRAKE light stays on after you fully released the handbrake / electronic parking brake, treat it as a brake-system warning — not “just the e-brake.” Check fluid level when safe, note whether the pedal feels soft or longer, and look for a stuck parking-brake switch under the lever or pedal. On cars with an EPB button, cycle park → drive → park once after a battery event; a stuck EPB switch or low fluid can keep the same red icon lit."
      },
      {
        title: "Brake warning light comes on and goes off while driving",
        body:
          "An intermittent red brake light often means fluid is near the Min mark and sloshes away from the float on turns or hills, a marginal parking-brake switch, or a pressure-differential switch sensing uneven hydraulic circuits. Do not ignore a light that “only flickers.” Top up to Max with the correct DOT fluid if low, confirm the parking brake fully releases, and have the system inspected if the light returns — especially with a soft pedal."
      }
    ],
    faqs: [
      {
        question: "What does the brake warning light mean?",
        answer:
          "The brake warning light — usually a red circle with an exclamation mark, or red BRAKE text — means the parking brake may still be on, brake fluid may be low, or there is a hydraulic brake-system fault. Release the parking brake first. If the light stays on, check fluid when safe and note pedal feel. Soft or sinking pedal means do not keep driving; get the system inspected or towed. It is not the amber ABS letters and not the horseshoe TPMS icon."
      },
      {
        question: "What does a red exclamation point on the dashboard mean?",
        answer:
          "If it is a red exclamation mark inside a circle (sometimes with side brackets), or red BRAKE text, it is the brake-system warning — parking brake on, low fluid, or hydraulic fault. That is the symbol quiz questions mean by “which symbol warns something is wrong with your brakes/breaks.” A triangle with ! is often a general caution lamp (different icon). Amber horseshoe with ! is usually TPMS, not brakes."
      },
      {
        question: "What is the dashboard brake warning light symbol?",
        answer:
          "The dashboard brake warning light symbol is typically a red circle with an exclamation mark in the center (ISO brake icon), sometimes with curved brackets, or the word BRAKE in red. It is not the amber ABS letters and not the amber horseshoe TPMS icon. Match color (red) and shape (full circle with !) on a symbol chart when identifying it."
      },
      {
        question: "Which symbol warns that there is something wrong with your brakes?",
        answer:
          "Usually the red circle with an exclamation mark (ISO brake symbol) or red BRAKE text. That warns the parking brake may be on, brake fluid may be low, or the hydraulic system needs attention. It is not the amber ABS letters and not the horseshoe TPMS icon. On a dashboard symbol chart, the red circle-with-! is the brake-system warning."
      },
      {
        question: "Which symbol warns that there is something wrong with your breaks?",
        answer:
          "Same answer as “brakes”: the red circle with an exclamation mark (or red BRAKE text) is the brake-system warning. “Breaks” is a common misspelling of brakes. It is not the amber ABS letters and not the amber horseshoe TPMS icon. Release the parking brake first; if the light stays on or the pedal feels soft, do not keep driving."
      },
      {
        question: "What does the brake warning light look like?",
        answer:
          "Most often a red circle with ! in the center, sometimes with bracket marks on the sides. Some cars spell BRAKE in red instead. Color is red — not amber. If you see a horseshoe/U-shape in amber, that is usually tire pressure (TPMS), not the main brake warning."
      },
      {
        question: "What is the emergency brake symbol on the dashboard?",
        answer:
          "There is rarely a separate \"emergency brake\" icon that stays on while driving. The red circle-with-! or BRAKE light often comes on when the parking brake / handbrake is engaged — release it fully and the light should go out. If it stays on, treat it as a brake-system warning (fluid, leak, or fault), not just the e-brake."
      },
      {
        question: "Is the horseshoe symbol the brake warning light?",
        answer:
          "Usually no. A horseshoe or U-shape with ! is the TPMS tire-pressure warning (amber/yellow). The brake system warning is a red circle with ! or BRAKE text. Shape and color together tell them apart on a symbol chart."
      },
      {
        question: "What does a brake system warning light mean?",
        answer:
          "A red brake system warning usually means the parking brake is on, brake fluid is low, or there is a fault in the hydraulic brake system. Check that the parking brake is released first. If the light stays on, check fluid level when safe and note whether the pedal feels soft — soft pedal means do not keep driving."
      },
      {
        question: "Is it safe to drive with the brake warning light on?",
        answer:
          "Only if the light was clearly the parking brake and it goes out when released, and the pedal feels normal. If the red brake light stays on, or braking feels soft or longer, do not continue — get the system inspected or towed."
      },
      {
        question: "What if the brake light and ABS light are both on?",
        answer:
          "Both lights together raise urgency. ABS may be offline and the main brake system may also have a fluid or sensor issue. Avoid hard driving; have the ABS and brake modules scanned and inspect for leaks before a long trip."
      },
      {
        question: "Can low brake fluid be dangerous?",
        answer:
          "Yes. Low brake fluid can indicate worn pads or a leak. If the pedal feels abnormal, do not continue driving."
      },
      {
        question: "Can I drive if it was just the parking brake?",
        answer:
          "If the light goes out after releasing the parking brake and braking feels normal, driving may be fine. If it stays on, inspect the system."
      },
      {
        question: "Why is the brake warning light still on after I changed pads and rotors?",
        answer:
          "Pads and rotors alone often do not clear the red brake warning. Common reasons: reservoir fluid dropped below the level sensor after pistons retracted, air left in the hydraulic circuit (pressure-differential switch), parking-brake switch not fully released, or a pad-wear sensor left unplugged. Check fluid to Max with the correct DOT fluid, confirm pedal feel, then scan brake/ABS codes if the light remains."
      },
      {
        question: "Is the brake warning light the same as the ABS light?",
        answer:
          "No. The brake warning light is usually red (circle with ! or BRAKE) and can involve the main hydraulic system or parking brake. The ABS light is usually amber letters and means anti-lock may be offline while normal braking often still works. Both on together raises urgency — inspect before a long trip."
      },
      {
        question: "Why is the brake warning light on with the parking brake off?",
        answer:
          "Once the parking brake is fully released, a red circle-with-! or BRAKE light that stays on usually means low brake fluid, a hydraulic imbalance, a stuck parking-brake switch, or another brake-system fault. Check fluid when safe and note pedal feel. Soft or sinking pedal means do not keep driving."
      },
      {
        question: "Why does the brake light come on and go off while driving?",
        answer:
          "Intermittent red brake warnings often mean fluid near Min (sloshing on turns), a marginal parking-brake switch, or a pressure-differential switch. Top up to Max with the correct DOT fluid if low, confirm the e-brake fully releases, and get an inspection if it keeps returning — especially with changed pedal feel."
      }
    ],
    related: [
      { href: "/dashboard-warning-lights-chart/", label: "Dashboard warning lights chart" },
      { href: "/symbols/abs-warning-light/", label: "ABS Warning Light" },
      { href: "/symbols/tire-pressure-warning-light/", label: "Tire Pressure Warning" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "tire-pressure-warning-light",
    symbolSlug: "tire-pressure-warning",
    title: "TPMS / Tyre Pressure Light Meaning — Horseshoe Symbol on Dash",
    metaDescription:
      "Tyre pressure symbol (horseshoe / U-shape)? What TPMS means, flashing vs steady, cold-weather drops, and what to do when pressure looks fine.",
    eyebrow: "Tyre and tire warning",
    h1: "Tire Pressure Warning Light Meaning",
    summary:
      "The tire pressure warning light — often called TPMS or the horseshoe dashboard symbol — usually means a tire may be underinflated or a pressure sensor needs attention. A steady amber light often points to low air; a flashing light at startup for 60–90 seconds then staying on often points to a sensor or system fault.",
    colorText: "Amber or yellow",
    canDriveText: "Slowly, if not flat",
    urgency: "Check soon",
    sections: [
      {
        title: "What it means",
        body:
          "The tire pressure monitoring system (TPMS) warns when a tire falls below a set threshold or when a sensor stops reporting believable data. On most dashboards the icon looks like a horseshoe, U-shape, or flat tire outline with an exclamation mark in the center — drivers often search for it as the horseshoe light or tyre pressure symbol. Low pressure reduces grip, wears tires faster, and can overheat a tire at highway speed. The light is usually amber or yellow, not red, but you should still check pressures before continuing."
      },
      {
        title: "Horseshoe symbol on the dashboard",
        body:
          "A horseshoe symbol on the dashboard (also described as a U-shape or flat-tire outline with !) is almost always the TPMS tire-pressure warning — amber or yellow, not the red brake circle with !. Match the open U / horseshoe shape first; if you see a full circle with ! or BRAKE text in red, that is the brake system, not tires. When the horseshoe light is on, check cold pressures with a gauge and inflate to the door-jamb placard before assuming a sensor fault."
      },
      {
        title: "Flashing vs steady TPMS light",
        body:
          "A steady TPMS light after you have been driving usually means low pressure on one or more tires — including a slow leak or pressure that dropped overnight in cold weather. A TPMS icon that flashes for about 60–90 seconds when you start the car, then stays on solid, often indicates a system or sensor fault rather than a simple low-air event. Some cars also flash briefly during the self-check, then turn off if all sensors read correctly. If yours flashes every startup and never clears, plan on checking pressures first, then scanning for TPMS codes or inspecting sensors."
      },
      {
        title: "When one tire shows a stuck PSI (for example always 32)",
        body:
          "If the dashboard always shows the same pressure on one corner — for example left rear stuck at 32 PSI even after you inflate to 36 or 40 with a manual gauge — that usually means the TPMS sensor or signal for that wheel is faulty, not that the tire is magically correct. Real low pressure changes when you add air; a frozen reading points to a dead sensor battery (common at 5–10 years), a damaged sensor from tire work, or a module that no longer trusts that corner. Confirm with a manual gauge on all four tires cold, then have the affected sensor tested or replaced and relearned if needed."
      },
      {
        title: "Cold weather and morning TPMS warnings",
        body:
          "Tire pressure drops as temperature falls — roughly 1 PSI for every 10°F (about 5.5 kPa per 5.5°C). A light that appears after the first cold night of the season, or that blinks in the morning then clears after driving, is often pressure-related rather than a puncture. Inflate to the cold specification on the driver's door jamb placard when the tires are cold (before driving or after sitting several hours), not to the maximum PSI molded on the tire sidewall."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Slow down if the car pulls, vibrates, or a tire looks visibly soft.",
          "Check all four tire pressures with a manual gauge when tires are cold.",
          "Inflate to the door jamb placard PSI (include the spare if your vehicle monitors it).",
          "Drive 5–10 minutes; many systems clear after corrected pressure registers.",
          "If pressure is correct on all corners but the light flashes at every startup or one PSI reading never changes, suspect a sensor and schedule TPMS diagnosis."
        ]
      },
      {
        title: "Direct vs indirect TPMS",
        body:
          "Direct TPMS uses a sensor in each wheel (or valve stem) and can often show individual tire pressures on the dash. Indirect TPMS estimates pressure from wheel speed and may not show per-tire numbers. If your display shows four separate pressures, you almost certainly have direct sensors — a stuck number on one corner is a strong sensor clue. After rotation, replacement tires, or new wheels, some vehicles need a relearn procedure even when sensors are healthy."
      },
      {
        title: "Common causes",
        items: [
          "One or more tires underinflated",
          "Cold-weather pressure drop overnight",
          "Puncture, nail, or slow leak",
          "Faulty or dead TPMS sensor battery",
          "Sensor damaged during tire repair or rotation",
          "Missing relearn after tire or wheel service",
          "TPMS module fault (more likely if the icon flashes at every startup)"
        ]
      },
      {
        title: "When to stop driving",
        body:
          "Stop as soon as safe if a tire looks flat, the car pulls hard to one side, you hear flapping or thumping, or steering shudders. Driving on a significantly underinflated tire can destroy the tire and damage the wheel. A steady TPMS light with normal handling and only a few PSI low is usually a check-soon situation, not an instant stop — but verify with a gauge, do not rely on the light alone."
      }
    ],
    faqs: [
      {
        question: "What does the horseshoe symbol on the dashboard mean?",
        answer:
          "It is usually the tire pressure monitoring system (TPMS). The horseshoe or U-shape with an exclamation mark means a tire may be low or a sensor fault was detected. Check cold pressures with a gauge and inflate to the door jamb placard value."
      },
      {
        question: "What does horseshoe symbol on dashboard mean?",
        answer:
          "Horseshoe symbol on dashboard = TPMS (tire pressure). Amber horseshoe / U-shape with ! means check tire pressures; it is not the red brake circle with !. Inflate to the door-jamb placard when tires are cold. If pressures are correct and the light flashes every startup, suspect a sensor fault."
      },
      {
        question: "Why does my TPMS light flash then stay on?",
        answer:
          "Flashing for 60–90 seconds at startup, then staying solid, often indicates a TPMS system or sensor fault. Confirm all tire pressures first; if they are correct and the pattern repeats every drive, have the sensors scanned — a failing sensor battery is common on older cars."
      },
      {
        question: "Why is my TPMS light on after cold weather?",
        answer:
          "Pressure drops about 1 PSI per 10°F of temperature fall. Overnight cold can push tires below the TPMS threshold without a nail or puncture. Inflate when tires are cold to the placard PSI."
      },
      {
        question: "Why is the TPMS light still on after I inflated the tires?",
        answer:
          "Some cars need a few minutes of driving or a manual relearn after inflation. If all pressures are correct on a gauge and the light returns within days, suspect a slow leak or a failing sensor."
      },
      {
        question: "Why does one tire always show the same PSI on the dash?",
        answer:
          "A stuck reading on one corner — for example always 32 PSI while a manual gauge shows a different value — usually means a faulty TPMS sensor for that wheel, not accurate pressure data. Sensor replacement and relearn are often required."
      },
      {
        question: "Can I drive with the TPMS light on?",
        answer:
          "Usually yes at reduced speed if the tire is not visibly flat and the car handles normally — but check pressure with a gauge first. Stop if the tire looks soft, the car pulls, or you hear tire slap. Low pressure at highway speed is unsafe."
      },
      {
        question: "Do I inflate tires to the number on the tire sidewall?",
        answer:
          "No. Use the cold pressure on the driver's door jamb placard or owner's manual. The sidewall shows the tire's maximum rating, not the correct pressure for your vehicle."
      }
    ],
    related: [
      { href: "/scenarios/winter-tpms-light/", label: "TPMS in cold weather" },
      { href: "/symbols/brake-warning-light/", label: "Brake Warning Light" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "abs-warning-light",
    symbolSlug: "abs-warning-light",
    title: "ABS Warning Light Meaning: Can You Still Brake?",
    metaDescription:
      "Learn what the ABS warning light means, how it differs from the brake warning light, whether you can keep driving, and what to check first.",
    eyebrow: "Brake system warning",
    h1: "ABS Warning Light Meaning",
    summary:
      "The ABS warning light means the anti-lock braking system may not work. Normal braking often remains, but emergency stops on slippery roads may be less controlled.",
    colorText: "Amber or yellow",
    canDriveText: "Yes, with caution",
    urgency: "Inspect soon",
    sections: [
      {
        title: "What it means",
        body: "ABS helps prevent wheel lock-up during hard braking. When the ABS light is on, the system may be disabled, but your regular brakes usually still work. The symbol often shows the letters ABS inside a circle."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Check whether the red brake warning light is also on — that is more urgent.",
          "Test braking gently in a safe place if you are unsure how the pedal feels.",
          "Avoid hard emergency stops if you can; increase following distance.",
          "Have the ABS system scanned for fault codes."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Faulty wheel speed sensor",
          "ABS module or wiring fault",
          "Low brake fluid on some vehicles",
          "Blown fuse or control unit issue",
          "Recent battery disconnect or voltage problem"
        ]
      },
      {
        title: "ABS vs brake warning light",
        body: "ABS alone usually means anti-lock assist may be unavailable. A red brake warning can mean low fluid, parking brake, or a hydraulic fault. If both lights are on, inspect the brake system before continuing."
      }
    ],
    faqs: [
      {
        question: "Can I drive without ABS?",
        answer: "Often yes if normal braking feels fine, but stopping distances on wet or icy roads may increase. Drive cautiously and repair the system soon."
      },
      {
        question: "Will ABS turn off after I restart the car?",
        answer: "Sometimes a temporary fault clears, but if the light returns, the system should be diagnosed."
      }
    ],
    related: [
      { href: "/symbols/brake-warning-light/", label: "Brake Warning Light" },
      { href: "/symbols/tire-pressure-warning-light/", label: "Tire Pressure Warning" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "traction-control-light",
    symbolSlug: "traction-control-light",
    title: "Car With Squiggly Lines Light Meaning — Traction Control (Wavy Lines)",
    metaDescription:
      "Car with squiggly or wavy lines on the dash? That's usually traction control. Flashing vs steady TC light, what to check first, and when it's safe to drive.",
    eyebrow: "Stability system warning",
    h1: "Traction Control Light Meaning",
    summary:
      "The traction control light — sometimes called the TC light or skid light — usually shows a car with squiggly or wavy lines under the tires. A flashing icon often means the system is actively limiting wheel spin; a steady amber light usually means traction control is off or has a fault. Brand labels such as VSC, ESC, ESP, or DSC point to the same family of systems.",
    colorText: "Amber or yellow",
    canDriveText: "Yes, with caution",
    urgency: "Inspect if steady",
    sections: [
      {
        title: "What it means",
        body:
          "Traction control (TC or TCS) reduces wheel spin when you accelerate on slippery surfaces. The dashboard symbol is often a small car outline with squiggly or wavy lines beneath it — drivers search for it as the car with squiggly lines light, wavy lines symbol, or slippery-road icon. When the light flashes briefly, the system is usually working. When it stays on steady, traction control may be switched off or a fault may be stored."
      },
      {
        title: "Flashing vs steady traction control light",
        body:
          "A flashing traction control light during hard acceleration on wet, icy, or loose gravel usually means the system is cutting power to regain grip — that is normal. A steady amber light at startup that does not turn off often means TC is disabled (button pressed) or the stability system detected a fault. If the same drive also triggers the check engine light, scan engine codes first; an engine misfire or sensor fault can disable traction control on many vehicles."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Check whether you pressed the TC or ESC off button — some cars show a steady light when traction control is intentionally disabled.",
          "If the light flashed only on slippery pavement, ease off the throttle; no repair is needed if it clears.",
          "If the light stays on, note whether the check engine, ABS, battery, or EPS light is also on.",
          "Scan ABS and chassis modules as well as the engine computer — a basic OBD-II P-code reader alone often misses wheel-speed and yaw-rate faults.",
          "Write down every code before clearing anything; intermittent lights that vanish after a restart still leave stored history."
        ]
      },
      {
        title: "Common causes of a steady light",
        items: [
          "Traction or stability control switched off manually",
          "Faulty wheel speed sensor or damaged tone ring",
          "Steering angle or yaw rate sensor fault (common after battery work or alignment)",
          "Engine misfire or emissions fault disabling stability aids",
          "Lost engine-speed signal (for example a failing crankshaft position sensor) that also kills the tachometer",
          "Low battery voltage after a weak alternator or recent jump-start",
          "Blown fuse or ABS/VSA control module communication fault"
        ]
      },
      {
        title: "Brand names: VSC, ESC, ESP, DSC, VSA, and Service Traction Control",
        body:
          "Automakers use different labels for the same idea. Toyota and Lexus often show Check VSC or VSC Off. Honda and Acura use VSA (Vehicle Stability Assist). Volkswagen and many European brands use ESC or ESP; Mercedes often shows an ESP-style car-with-lines icon. BMW may say DSC. GM vehicles (Chevy, GMC, Cadillac) sometimes display Service Traction Control as a message instead of — or in addition to — the squiggly-lines icon. Treat those messages like a steady traction or stability warning: the system has detected a fault or lost a required input (wheel speed, yaw rate, steering angle, or engine RPM). Scan the ABS/chassis modules before replacing parts."
      },
      {
        title: "When traction control appears with a dead tach or limp feel",
        body:
          "If Service Traction Control (or a steady TC light) appears at the same time the tachometer sticks at zero, the car may have lost a usable engine-speed signal. Traction and stability systems need engine RPM and wheel-speed data; when a crankshaft position sensor, harness, or related circuit fails, the cluster can show RPM at 0 while the car is still moving, and stability aids shut down. Scan the ECM and ABS modules — do not assume the traction module itself is the first part to replace. Drive only a short distance if the engine still runs smoothly and braking feels normal, then get codes read the same day."
      },
      {
        title: "Traction control vs stability control (ESC/ESP)",
        body:
          "Traction control limits drive-wheel spin during acceleration. Electronic stability control (ESC, ESP, VSC, or DSC on some brands) also helps correct skids by braking individual wheels. Many dashboards use similar car-with-lines icons; your owner's manual label may say TC, TCS, ESC, ESP, VSC, or DSC. A steady warning usually means the broader stability system needs attention, not just tire pressure or brakes alone."
      }
    ],
    faqs: [
      {
        question: "What is the car with squiggly lines on the dashboard?",
        answer:
          "It is usually the traction control or stability control warning. The wavy or squiggly lines under a car outline mean the system is active, off, or has a fault related to wheel slip. Flashing on a wet road is often normal; steady amber after startup deserves a scan or button check."
      },
      {
        question: "What does a car with wavy lines symbol mean?",
        answer:
          "A car with wavy or squiggly lines under it is the traction or stability control symbol on most vehicles. Brief flashing on slippery pavement usually means the system is working. A light that stays on in dry weather often means TC was switched off or a sensor/module fault is stored — check the Off button, then scan ABS/chassis codes."
      },
      {
        question: "What does Service Traction Control mean?",
        answer:
          "Service Traction Control is a dashboard message (common on Chevy and other GM vehicles) that the traction or stability system needs diagnosis. It is not a scheduled oil-change reminder. Scan ABS and chassis codes; wheel speed sensors, yaw-rate sensors, and lost engine-speed signals are frequent causes. Fix the stored fault rather than ignoring the message for weeks."
      },
      {
        question: "Why is my traction control light on?",
        answer:
          "Most often the system was turned off, or a wheel speed sensor, steering or yaw sensor, or engine fault stored a code. Check the TC/ESC button first, then scan ABS and engine modules if the light stays on every trip."
      },
      {
        question: "Is it safe to drive with the traction control light on?",
        answer:
          "Usually yes if the car drives normally and no red warnings are on — but grip on wet or icy roads may be reduced if TC is disabled. Avoid hard acceleration and increase following distance until the system is checked. If the tach is stuck at zero or the car feels like limp mode, treat it as more urgent and scan the same day."
      },
      {
        question: "Why did traction control and check engine light come on together?",
        answer:
          "An engine or transmission fault can disable traction control while the powertrain is in limp mode. Scan the check engine codes first; fixing the underlying engine fault often clears the TC light without a separate repair."
      },
      {
        question: "Does traction control affect the ABS light?",
        answer:
          "They share wheel speed sensors on many cars. A bad sensor can trigger ABS and traction warnings together, sometimes with a battery or steering light after low voltage. See our guide on two warning lights together if multiple icons are on."
      },
      {
        question: "Is VSC the same as traction control?",
        answer:
          "VSC (Vehicle Stability Control) is Toyota/Lexus naming for the stability system that includes traction control. A Check VSC light or VSC Off message should be treated like a traction/stability warning on other brands — confirm you did not press Off, then scan for ABS/VSC codes if it stays on."
      },
      {
        question: "What does the VSA light mean on a Honda?",
        answer:
          "VSA (Vehicle Stability Assist) is Honda/Acura naming for electronic stability and traction control. A VSA light that stays on after startup usually means the system is off or has a fault — same urgency as a steady TC/ESC light on other cars. Check the VSA Off button, then scan ABS/VSA modules if it returns every trip."
      },
      {
        question: "What does a VW or Mercedes traction control light mean?",
        answer:
          "On Volkswagen and Mercedes-Benz cars, the traction or stability warning is often an ESC/ESP-style car-with-lines icon (sometimes with a triangle). Flashing on a slippery road can mean the system is intervening; a steady light usually means ESC/traction is off or a wheel-speed / yaw sensor fault is stored. Scan ABS/ESP modules — do not assume the light is only tire pressure."
      },
      {
        question: "What is the car with zig zag or swerve lines on the dashboard?",
        answer:
          "Zig zag, swerve, or squiggly lines under a car outline are almost always the traction or stability control symbol — the same family as wavy-lines and slippery-road icons. Brief flashing on wet or icy pavement is often normal intervention; a light that stays on in dry weather needs the Off-button check and, if it persists, an ABS/chassis scan."
      }
    ],
    related: [
      { href: "/symbols/abs-warning-light/", label: "ABS Warning Light" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/symbols/battery-warning-light/", label: "Battery Warning Light" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "coolant-temperature-warning-light",
    symbolSlug: "coolant-temperature-warning",
    title: "Coolant Symbol Meaning — Temperature Warning Light & When to Stop",
    metaDescription:
      "Coolant symbol (thermometer / engine coolant symbol) usually means overheating risk. Stop safely, cool down, check level — antifreeze light and radiator-cap icon tips included.",
    eyebrow: "Red engine warning",
    h1: "Coolant Symbol / Temperature Warning Light Meaning",
    summary:
      "The coolant symbol — usually a thermometer in liquid, also called the engine coolant symbol or antifreeze light — means the engine may be overheating or, on some cars, that coolant level is low. Stop safely, let the engine cool, and check level only when it is safe. A light that comes on and off still deserves a cooling-system check.",
    colorText: "Red",
    canDriveText: "No. Stop safely.",
    urgency: "High",
    sections: [
      {
        title: "What it means",
        body:
          "This warning usually shows a thermometer in liquid or a red temperature symbol. It means the engine coolant temperature is higher than normal, which can lead to serious engine damage if ignored. Treat a red temperature or overheat light as \"pull over soon,\" not \"finish the trip and see.\""
      },
      {
        title: "Low coolant light vs temperature / overheat light",
        body:
          "Some vehicles have a separate low-coolant icon (often a reservoir or float symbol) that means the overflow tank is low — not necessarily that the engine is already overheating. A temperature / overheat light (thermometer) means the system thinks coolant is too hot. Both matter: low coolant can become overheating within minutes. Check your owner's manual artwork if you are unsure which icon you have, then check reservoir level only when the engine is cool."
      },
      {
        title: "Coolant symbol on the dash vs on the radiator / reservoir cap",
        body:
          "The same thermometer-in-liquid artwork often appears on the radiator or coolant-reservoir cap — that marks the cooling-system fill point, not a live warning. On the dashboard, a lit coolant symbol (especially red) is an active temperature or level warning while you drive. Do not open a pressurized radiator or reservoir cap when the engine is hot, even if the cap itself shows the coolant symbol."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Pull over safely and turn off the engine.",
          "Wait at least 15–30 minutes before opening the coolant cap — hot coolant can spray and burn.",
          "Check for steam, sweet smell, or visible leaks under the car.",
          "Check the coolant reservoir level only when the system is cool, if you know how to do so safely.",
          "If the gauge climbs into the red or steam appears, do not limp home — arrange a tow."
        ]
      },
      {
        title: "When the light comes on and off",
        body:
          "An intermittent coolant or temperature light can still mean a real problem. Common patterns include low coolant that sloshes away from a level sensor, a sticking thermostat, a cooling fan that only runs sometimes, a weak water pump, or a flaky coolant temperature sensor/wiring. If the light returns after you top up coolant, or the gauge climbs when the light flashes, treat it as an overheating risk and get the system pressure-tested."
      },
      {
        title: "Common causes",
        items: [
          "Low coolant level or leak",
          "Faulty thermostat",
          "Cooling fan not running",
          "Blocked radiator or airflow issue",
          "Water pump failure",
          "Faulty coolant temperature sensor or connector"
        ]
      },
      {
        title: "When it is most serious",
        body:
          "Stop immediately if you see steam from under the hood/bonnet, smell coolant, hear boiling, or lose power. Driving an overheating engine can warp the cylinder head or cause costly head-gasket damage."
      }
    ],
    faqs: [
      {
        question: "What does the coolant symbol mean?",
        answer:
          "The coolant symbol is usually a thermometer standing in liquid (sometimes called the engine coolant symbol). On the dashboard it warns that coolant temperature may be too high or — on some cars with a separate reservoir icon — that coolant level is low. Treat a red coolant symbol while driving as stop-safely-soon, not finish-the-trip."
      },
      {
        question: "What does the engine coolant temperature light mean?",
        answer:
          "It is an overheating / cooling-system warning. A steady red temperature light while driving means pull over safely, shut the engine off, and let it cool before opening anything in the cooling system. Continuing to drive can damage the head gasket or warp the head within minutes."
      },
      {
        question: "What does the engine coolant symbol on the dashboard mean?",
        answer:
          "The engine coolant symbol is usually a thermometer in liquid (or a similar temperature icon). It means the cooling system thinks temperature is too high or — on some cars with a separate reservoir icon — coolant level is low. Treat a red thermometer while driving as stop-safely-soon, not finish-the-trip."
      },
      {
        question: "What does the coolant symbol on the radiator or reservoir cap mean?",
        answer:
          "On the radiator or coolant-reservoir cap, the coolant symbol marks the cooling-system fill point — it is labeling the cap, not a dashboard warning. Never open that pressurized cap when the engine is hot. A lit coolant / thermometer symbol on the dash while driving is the active overheating or low-coolant warning."
      },
      {
        question: "What does an antifreeze light on the dash mean?",
        answer:
          "“Antifreeze light” is a common name for the coolant / temperature warning. Antifreeze is the coolant mix; the light is about cooling-system temperature or level, not a separate fluid brand. Stop safely, let the engine cool, then check the reservoir when cool. If steam appears or the gauge is in the red, tow rather than limp home."
      },
      {
        question: "Can I keep driving with the coolant light on?",
        answer:
          "No — not as a plan. If the temperature or overheat light is on, stop as soon as it is safe. A very short move out of a live lane may be necessary, but limping many miles risks expensive engine damage. If you see steam or the gauge is in the red, shut down and tow."
      },
      {
        question: "What if the coolant light goes on and off?",
        answer:
          "Intermittent lights often mean low coolant, a sticking thermostat, an intermittent fan, or a sensor issue — not a false alarm you can ignore. Check reservoir level when cool, look for leaks, and confirm the radiator fan runs when the engine is hot or A/C is on. If the light returns, get a cooling-system diagnosis."
      },
      {
        question: "Can I add water if coolant is low?",
        answer:
          "Only when the engine is cool and you use the correct coolant mix recommended in your manual. Plain water is a temporary emergency measure on some vehicles, not a long-term fix."
      },
      {
        question: "Why did the light come on in traffic?",
        answer:
          "Low airflow at idle, a weak fan, low coolant, or a stuck thermostat can trigger overheating in stop-and-go driving. Watch the temperature gauge; if it climbs, pull over and shut the engine off."
      },
      {
        question: "What if the coolant light stays on after I add coolant?",
        answer:
          "Topping up the reservoir does not fix a leak, stuck thermostat, failed fan, or bad temperature sensor. If the thermometer / antifreeze light stays on (or returns within a short drive) after you add coolant when cool, stop driving if the gauge climbs or steam appears, and get the cooling system pressure-tested rather than repeatedly topping up."
      }
    ],
    related: [
      { href: "/symbols/oil-pressure-warning-light/", label: "Oil Pressure Warning" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/scenarios/red-dashboard-lights/", label: "Red dashboard lights guide" }
    ]
  },
  {
    pageSlug: "airbag-warning-light",
    symbolSlug: "airbag-warning-light",
    title: "Airbag Warning Light Meaning — SRS Light, Person With Airbag Symbol",
    metaDescription:
      "Airbag / SRS light on? What the person-with-airbag symbol means, whether bags may be disabled, common causes, and what to check first.",
    eyebrow: "Safety warning",
    h1: "Airbag Warning Light Meaning",
    summary:
      "The airbag warning light means the supplemental restraint system may not deploy correctly in a crash. The car may still drive, but passenger protection could be reduced.",
    colorText: "Amber or yellow",
    canDriveText: "Usually yes",
    urgency: "Inspect soon",
    sections: [
      {
        title: "What it means",
        body: "The airbag or SRS light indicates a fault in the airbag, seatbelt pretensioner, crash sensor, or control module. The symbol may show a seated person with an airbag or the words AIR BAG / SRS."
      },
      {
        title: "What does the airbag / SRS light look like?",
        body:
          "Most cars show a seated figure with a circle (airbag) in front of them, or the letters SRS / AIR BAG in amber or yellow. It is not the red brake circle-with-! and not the check-engine outline. On a dashboard symbols chart, look for the person-with-airbag icon under safety warnings."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Check whether the light stays on after startup — it should normally go out briefly during self-check.",
          "Make sure nothing is blocking the seat or seatbelt buckle.",
          "Avoid placing heavy items on passenger seats that can confuse seat sensors.",
          "Book a diagnostic check for the restraint system — a basic engine-only OBD reader often misses SRS codes."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Seat occupancy sensor fault",
          "Loose wiring under seats after seat movement",
          "Clock spring or steering wheel module issue",
          "Previous accident repair or disconnected connector",
          "Low voltage / battery event that set a temporary code",
          "Control module fault"
        ]
      },
      {
        title: "Does an SRS light mean the airbags are disabled?",
        body:
          "Often yes for at least part of the system — the module has detected a fault and may inhibit deployment of one or more bags or pretensioners until repaired. It does not always mean every bag is dead, but you should treat protection as unreliable until scanned and fixed. Do not clear the light and ignore it."
      },
      {
        title: "Airbag light after moving the seats or a battery change",
        body:
          "Seat tracks hide occupancy-sensor and pretensioner connectors. Sliding the seat fully forward/back for cleaning, installing covers, or working under the seat can unplug or pinch a connector and set the amber person-with-airbag light. A weak battery or jump-start can also store a temporary SRS code. Reseat connectors under both front seats if you recently moved them, confirm battery voltage is healthy, then scan SRS codes — do not keep clearing the light without a fix."
      },
      {
        title: "Why you should not ignore it",
        body: "Unlike an engine maintenance light, an airbag fault affects crash protection. The vehicle may still be drivable, but airbags or pretensioners may not work as designed until the fault is repaired."
      }
    ],
    faqs: [
      {
        question: "What does the airbag warning light mean?",
        answer:
          "It means the supplemental restraint system (SRS) stored a fault — airbags, pretensioners, sensors, clock spring, or wiring. The icon is usually a seated person with an airbag, or SRS / AIR BAG text in amber. The car may still drive, but crash protection may be reduced until diagnosed."
      },
      {
        question: "What does the person with airbag symbol on the dash mean?",
        answer:
          "The seated person with a circle (airbag) in front — or SRS / AIR BAG letters — is the restraint-system warning. It means a fault was stored and crash protection may be reduced until scanned and repaired. It is not the red brake circle-with-! and not the check-engine outline."
      },
      {
        question: "If the airbag SRS light is on, does that mean the airbag system is disabled?",
        answer:
          "Often yes for the affected circuit — the module may inhibit one or more bags or pretensioners until the fault is fixed. It is not a guarantee that every bag is dead, but you should not assume full protection. Get an SRS scan (not only a cheap engine OBD reader) and repair before treating the light as cosmetic."
      },
      {
        question: "Is it safe to drive with the airbag light on?",
        answer:
          "The car may drive normally, but crash protection may be reduced. Have the SRS system inspected as soon as practical — especially before highway trips or if the light came on after seat work, a battery change, or an impact."
      },
      {
        question: "Can a weak car battery cause the airbag light?",
        answer:
          "Low voltage during startup can sometimes trigger warning lights temporarily. If the SRS light stays on after a solid charge and a few drive cycles, the system still needs diagnosis — do not assume it will clear on its own."
      },
      {
        question: "What does the SRS light look like on the dashboard?",
        answer:
          "Usually a seated figure with a round airbag in front, or the letters SRS / AIR BAG. Color is typically amber or yellow. Confirm in your owner's manual — brands vary the artwork slightly."
      },
      {
        question: "Why did the airbag light come on after I moved the seats?",
        answer:
          "Occupancy-sensor and pretensioner wiring runs under the seats. Sliding seats fully or working under them can unseat a connector and trigger the amber person-with-airbag / SRS light. Reseat connectors carefully, then get an SRS scan — do not ignore the light even if the car drives normally."
      }
    ],
    related: [
      { href: "/dashboard-warning-lights-chart/", label: "Dashboard warning lights chart" },
      { href: "/symbols/battery-warning-light/", label: "Battery Warning Light" },
      { href: "/scenarios/lights-on-at-startup/", label: "Multiple lights at startup" },
      { href: "/scenarios/red-dashboard-lights/", label: "Red dashboard lights guide" }
    ]
  },
  {
    pageSlug: "low-fuel-warning-light",
    symbolSlug: "low-fuel-warning",
    title: "Low Fuel Level Light (Fuel Pump Symbol) — How Far Can You Drive?",
    metaDescription:
      "Low fuel level meaning: amber fuel-pump icon when the tank is near reserve. How far you may still drive, what the symbol looks like, and what to do before it runs dry.",
    eyebrow: "Fuel warning",
    h1: "Low Fuel Warning Light Meaning",
    summary:
      "Low fuel level on the dash means the tank is getting empty. The amber fuel-pump light is your cue to refuel soon — running dry can leave you stranded and, on some vehicles, make restarting harder after filling up.",
    colorText: "Amber or yellow",
    canDriveText: "Yes, refuel soon",
    urgency: "Low to medium",
    sections: [
      {
        title: "What it means",
        body: "A low fuel level warning usually shows as a fuel-pump icon. It appears before the tank is completely empty, giving you time to reach a station. Remaining range varies widely by vehicle and driving style."
      },
      {
        title: "What does low fuel level mean on the dashboard?",
        body: "Low fuel level (sometimes worded as “fuel level low” in the cluster message) means the sender estimates the tank is near reserve. It is an amber fuel-pump symbol on most cars — not a red stop-now light. Plan to refuel at the next safe station; do not treat the last miles as guaranteed. If the pump light stays on after a full fill, the fuel-level sender or cluster may be faulty."
      },
      {
        title: "What does fuel level low meaning on the dashboard?",
        body:
          "Fuel level low meaning is the same warning as low fuel level: the cluster estimates the tank is near reserve. You will usually see an amber fuel-pump icon, sometimes with a short message such as “Fuel level low.” It is not the oil-can light and not a red stop-now fault. Refuel at the next safe station; remaining range is an estimate, not a guarantee. If the message or pump light stays on after a full fill, have the fuel-level sender checked."
      },
      {
        title: "Which symbol warns that you are low on fuel?",
        body: "The low fuel warning is the fuel-pump (gas-station pump) icon on the dashboard, almost always amber or yellow — not red. Many clusters also place a small triangle on the left or right of the pump to show which side the filler door is on. It is not the oil-can light (engine oil) and not the check-engine light. If you are looking at a chart of dashboard symbols, the pump icon is the one that means refuel soon."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Note the estimated range if your dashboard shows it.",
          "Refuel at the next safe opportunity — do not rely on the last few miles.",
          "On diesel vehicles, running very low can increase the risk of drawing air or sediment into the fuel system.",
          "Reset your trip computer after refueling if you track fuel use."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Fuel level genuinely low",
          "Faulty fuel level sender",
          "Instrument cluster glitch",
          "Recent steep hill or sharp turn affecting sender reading"
        ]
      },
      {
        title: "How far can you go?",
        body: "Some cars have 30–50 miles of reserve after the light appears, but this is not guaranteed. Highway driving, cold weather, and heavy loads use more fuel. Treat the light as a prompt to refuel, not a precise countdown."
      },
      {
        title: "Low fuel light vs oil light",
        body: "Drivers sometimes confuse the amber fuel-pump icon with the oil-can warning. Low fuel is usually yellow/amber and means the tank is low — you can keep driving to a station. A red oil-can light means oil pressure may be too low and you should stop safely. If both appear, treat oil pressure as the urgent one first."
      }
    ],
    faqs: [
      {
        question: "What does low fuel level mean?",
        answer:
          "Low fuel level means the tank is near reserve. On most cars the amber fuel-pump light comes on before the tank is empty so you can reach a station. Refuel soon; remaining miles are not guaranteed."
      },
      {
        question: "What does fuel level low mean on the dashboard?",
        answer:
          "“Fuel level low” is the same idea as the low fuel warning: estimated fuel is low. Match the fuel-pump symbol (not the oil can). Drive carefully to the next station and fill up. If it stays on after a full tank, check the fuel-level sender."
      },
      {
        question: "What does fuel level low meaning on the dashboard?",
        answer:
          "Fuel level low meaning on the dashboard = the tank is near reserve. On most cars that shows as an amber fuel-pump light or a “fuel level low” cluster message. Refuel soon; do not treat the last miles as guaranteed. If it stays on after you fill up, the fuel-level sender may be faulty."
      },
      {
        question: "Which symbol warns that you are low on fuel?",
        answer:
          "The fuel-pump (gas pump) icon — usually amber or yellow on the dashboard. Many cars also show a small arrow next to the pump pointing to the filler side. It is not the oil-can symbol and not the check-engine light. When that pump light comes on, plan to refuel soon rather than stretch the last miles."
      },
      {
        question: "What does the low fuel warning light look like?",
        answer:
          "It looks like a small fuel pump or gas-station pump nozzle. Color is typically amber/yellow. Some clusters add a left/right triangle for the filler door. If you searched for low fuel warning light or low fuel warning and see a red oil can instead, that is a different warning (oil pressure)."
      },
      {
        question: "How far can you drive with the low fuel light on?",
        answer:
          "Often tens of miles remain, but reserve varies by car, speed, hills, A/C, and load. Do not treat any number as guaranteed. Use the estimated range on the dash if shown, then refuel at the next safe station. Running dry can leave you stranded and, on some diesels, complicate restart after filling."
      },
      {
        question: "Is it bad to run the tank to empty?",
        answer:
          "It can leave you stranded and may pull debris or air into the fuel system on some vehicles. Refuel before the tank is empty when possible."
      },
      {
        question: "Why does the fuel light flicker on hills?",
        answer:
          "Fuel slosh can briefly trigger the sender. If the light stays on level ground, the tank is likely genuinely low."
      },
      {
        question: "Can a bad fuel level sensor cause a false low fuel light?",
        answer:
          "Yes. A failing fuel-level sender or cluster glitch can show empty (or keep the light on) when the tank still has fuel. After you fill up, if the gauge stays wrong or the light will not clear, have the sender and cluster diagnosed — do not keep driving on a false empty reading without confirming at a station."
      },
      {
        question: "Is the low fuel light the same as the check engine light?",
        answer:
          "No. Low fuel is the pump icon and means the tank is low. The check-engine light is a separate engine outline (often amber) that stores diagnostic codes. You can get both at once if running very low triggers misfires or evaporative-system codes, but they are different warnings."
      }
    ],
    related: [
      { href: "/dashboard-warning-lights-chart/", label: "Dashboard warning lights chart" },
      { href: "/symbols/oil-pressure-warning-light/", label: "Oil Pressure Warning" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/scenarios/red-dashboard-lights/", label: "Red dashboard lights guide" }
    ]
  },
  {
    pageSlug: "power-steering-warning-light",
    symbolSlug: "power-steering-warning",
    title: "Power Steering Warning Light Meaning — Steering Wheel With Exclamation",
    metaDescription:
      "Power steering warning light meaning: steering wheel with exclamation mark, heavy steering, EPS vs hydraulic assist, and what to check when the light comes on with the battery light.",
    eyebrow: "Steering warning",
    h1: "Power Steering Warning Light Meaning",
    summary:
      "The power steering warning light — often a steering wheel outline with an exclamation mark — means steering assistance may be reduced or offline. The car can usually still be steered, but it may feel much heavier. Low voltage, a failing EPS motor, or (on older cars) low power-steering fluid are common causes.",
    colorText: "Amber or yellow",
    canDriveText: "Yes, carefully",
    urgency: "Inspect soon",
    sections: [
      {
        title: "What it means",
        body:
          "Most modern cars use electric power steering (EPS). When the cluster shows a steering-wheel icon with !, assist may be limited or disabled. You can often still drive, but parking-lot turns and low-speed maneuvers need more muscle. This is not the same as the red brake warning (circle with !) — that icon is about the brake system, not steering."
      },
      {
        title: "Steering wheel with ! vs brake circle with !",
        body:
          "Drivers often mix these two “exclamation” icons. A steering-wheel outline with ! (sometimes with a short line through the wheel) is the power-steering / EPS warning — the wheel may feel heavy. A full circle with ! (or the word BRAKE) is the brake-system warning — treat that as brake-related, not assist. The amber horseshoe with ! is TPMS (tire pressure), not steering. Match shape first: wheel vs circle vs U-shape."
      },
      {
        title: "Steering wheel !, ABS, and traction control together",
        body:
          "When the steering-wheel-with-! light comes on with ABS, traction control, or a brake warning at the same time, a shared cause is more likely than three separate failures — often low battery voltage, a weak alternator, or a ground / CAN-network glitch after a battery change. EPS, ABS, and stability modules all need stable power and a valid steering-angle signal. Test the charging system first, then scan ABS/EPS modules (an engine-only code reader may miss them)."
      },
      {
        title: "Electric (EPS) vs hydraulic power steering",
        body:
          "EPS cars have no traditional power-steering fluid reservoir for assist — the fault is electrical or motor/module related. Older hydraulic systems use a belt-driven pump and fluid; a slipping belt, low fluid, or pump failure can light a steering warning and make the wheel heavy. Check your owner's manual for which system you have before buying fluid."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Note whether the battery or charging light is also on — low voltage often disables EPS.",
          "At low speed, confirm you can still steer; if the wheel locks or feels stuck, stop safely.",
          "For hydraulic systems, check power-steering fluid level when cool if the reservoir is accessible.",
          "Inspect the serpentine belt for cracks or glazing on hydraulic cars.",
          "Scan for EPS / steering-angle codes; a basic engine-only OBD reader may miss them."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Low battery voltage or failing alternator (EPS needs stable power)",
          "EPS motor, torque sensor, or control module fault",
          "Steering angle sensor not calibrated after battery or alignment work",
          "Low power-steering fluid or leak (hydraulic systems)",
          "Slipping or broken drive belt (hydraulic pump)"
        ]
      },
      {
        title: "When it is most serious",
        body:
          "Get help the same day if steering suddenly becomes extremely heavy at speed, the battery light is also on, or multiple stability warnings appear. Do not ignore a steady EPS light for weeks — assist can drop without much warning when voltage sags."
      }
    ],
    faqs: [
      {
        question: "What does a steering wheel with an exclamation mark mean?",
        answer:
          "It is usually the power steering warning. Assist may be reduced. Drive carefully to a shop, especially if the wheel feels heavy. It is not the red brake circle-with-! light."
      },
      {
        question: "What does a car with a line on the steering wheel mean on the dash?",
        answer:
          "Many clusters draw the EPS icon as a steering wheel with a short vertical or diagonal line (sometimes plus !). That still means power-steering assist may be limited — not a lane-keep icon and not the brake circle. If the wheel feels heavy, treat it as an EPS warning and check battery/charging voltage first on electric systems."
      },
      {
        question: "Why would the steering wheel with exclamation, ABS, and traction control come on together?",
        answer:
          "Shared power or network issues are common: weak battery, charging fault, or steering-angle sensor / ABS module communication after a jump-start or battery replacement. Confirm you can still brake and steer, then test voltage and scan ABS/EPS — do not assume three unrelated parts failed at once."
      },
      {
        question: "Why is my steering heavy when the power steering light is on?",
        answer:
          "Without assist, you are turning the rack mostly by hand. At parking speeds that feels dramatic; at highway speed it may feel closer to normal but still needs repair. Check charging voltage on EPS cars before replacing the steering rack."
      },
      {
        question: "Can a weak battery cause the power steering light?",
        answer:
          "Yes. EPS is sensitive to low voltage during cranking or while idling with many accessories on. If the battery light or multiple warnings came on together, test the battery and alternator first."
      },
      {
        question: "Is it safe to drive with the power steering light on?",
        answer:
          "Usually yes for a short trip if you can still steer and no red brake/oil/temperature lights are on. Avoid high-speed emergency maneuvers and get the system scanned soon."
      }
    ],
    related: [
      { href: "/symbols/battery-warning-light/", label: "Battery Warning Light" },
      { href: "/symbols/brake-warning-light/", label: "Brake Warning Light" },
      { href: "/scenarios/lights-on-at-startup/", label: "Multiple lights at startup" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  },
  {
    pageSlug: "oil-level-low-warning-light",
    symbolSlug: "oil-level-low",
    title: "Low Oil Level Warning Light Meaning — Not the Same as Oil Pressure",
    metaDescription:
      "Low oil level warning light meaning: yellow oil-can or oil level icon vs red oil pressure light, what to check on the dipstick, and when you can still drive a short distance.",
    eyebrow: "Maintenance warning",
    h1: "Low Oil Level Warning Light Meaning",
    summary:
      "A low oil level warning — often amber or yellow, sometimes an oil can with level marks — means the engine may be low on oil quantity. It is not the same as the red oil-pressure warning. Check the dipstick or oil-level display when the engine is cool or as the manual directs, then top up with the correct grade if needed.",
    colorText: "Amber or yellow (usually)",
    canDriveText: "Short distance after checking",
    urgency: "Inspect soon",
    sections: [
      {
        title: "What it means",
        body:
          "The low oil level light (or message) means the oil quantity in the sump may be below the minimum mark. Many European cars (including some VW/Audi models) use a yellow oil-can icon for level. That is a maintenance / top-up alert — still important, but different urgency from a red oil-pressure can that appears while driving."
      },
      {
        title: "Low oil level vs oil pressure (do not confuse them)",
        body:
          "Red oil-can while driving = oil pressure may be too low → stop safely and shut the engine off. Amber/yellow oil level or oil-can with level lines = quantity may be low → check and top up soon. Low level can eventually cause low pressure, so do not ignore a level warning for weeks. If both appear, treat it as an oil-pressure emergency first."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Park on level ground and wait as your manual recommends before checking the dipstick or electronic oil-level menu.",
          "If level is below MIN, add the correct oil grade in small amounts and recheck — do not overfill.",
          "Look under the car for fresh oil spots; note oil consumption between services.",
          "If the red oil-pressure light is also on, stop driving and arrange a tow.",
          "Book service if you must add oil often or the level warning returns quickly."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Oil overdue for a change / gradual consumption",
          "Small leak (valve cover, oil filter, pan gasket)",
          "Turbo or piston-ring oil use on higher-mileage engines",
          "Incorrect last fill (underfilled after service)",
          "Faulty oil level sensor (less common — verify with dipstick when available)"
        ]
      },
      {
        title: "When it is most serious",
        body:
          "Stop if the red oil-pressure warning appears, you hear knocking, or oil is pouring under the car. A level warning alone with a normal-running engine usually allows a careful short drive to buy oil or reach a shop after you confirm the dipstick."
      }
    ],
    faqs: [
      {
        question: "Is the yellow oil light the same as the red oil pressure light?",
        answer:
          "No. Yellow/amber oil level warnings mean check and top up oil quantity. A red oil-can pressure light while driving means stop — lubrication pressure may be too low. See our oil pressure guide if the icon is red and stays on while the engine runs."
      },
      {
        question: "Can I drive with the low oil level light on?",
        answer:
          "Only after you check the level. If it is just slightly low, top up and drive gently to a shop. If the dipstick is dry or the red pressure light is on, do not keep driving."
      },
      {
        question: "Why does my VW or Audi show a yellow oil can?",
        answer:
          "Many VW/Audi cars use a yellow oil-can symbol for minimum oil level, not red oil pressure. Check oil level with the car on level ground as the manual describes (some use an electronic measurement instead of a dipstick)."
      },
      {
        question: "How much oil should I add?",
        answer:
          "Add small amounts of the grade on the oil cap or manual, then recheck. The distance from MIN to MAX is often less than a full quart/liter — overfilling can cause its own problems."
      }
    ],
    related: [
      { href: "/symbols/oil-pressure-warning-light/", label: "Oil Pressure Warning" },
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/scenarios/red-dashboard-lights/", label: "Red dashboard lights guide" }
    ]
  },
  {
    pageSlug: "transmission-warning-light",
    symbolSlug: "transmission-warning",
    title: "Transmission Warning Light Meaning — Gearbox Fault and Overheat",
    metaDescription:
      "Yellow transmission warning light symbol meaning: gear/AT temperature icon, limp mode, whether you can keep driving, and what to check before a long trip.",
    eyebrow: "Drivetrain warning",
    h1: "Transmission Warning Light Meaning",
    summary:
      "A yellow transmission warning light symbol — often a gear icon, thermometer in a gear, or an AT/transmission message — means the gearbox control system detected a fault or abnormal temperature. The car may still move, sometimes in limp mode with limited gears. Drive gently and get codes scanned soon.",
    colorText: "Amber or yellow",
    canDriveText: "Gently, if it still shifts",
    urgency: "Inspect soon",
    sections: [
      {
        title: "What it means",
        body:
          "Automatic and dual-clutch gearboxes use sensors for fluid temperature, pressure, and gear position. When a fault is stored, the cluster may show a gear symbol, a temperature-in-gear icon, or a message such as Transmission malfunction. Manual cars rarely have this light; clutch or gearbox issues more often show as feel/noise rather than a dedicated lamp."
      },
      {
        title: "What does a yellow transmission warning light symbol mean?",
        body:
          "A yellow (amber) transmission warning light symbol is an inspect-soon alert for the gearbox or AT temperature — not the same urgency as a red oil-pressure or brake light. Match the gear / AT artwork first; do not confuse it with the oil can or a plain check-engine outline. Drive gently, avoid towing or hard acceleration, and scan transmission codes soon. If limp mode, slipping, or an overheat message stays on after a cool-down, minimize driving and consider a tow."
      },
      {
        title: "What to do first",
        ordered: true,
        items: [
          "Note whether the check engine light is also on — many transmission faults store powertrain codes.",
          "If the car is in limp mode (stuck in one gear, harsh shifts), avoid highway speeds and tow if needed.",
          "Do not keep driving hard, towing, or sitting in traffic with a transmission overheat warning.",
          "Check for burnt smell or red/brown fluid leaks under the center of the car.",
          "Scan TCM / transmission codes — not only generic engine P-codes when possible."
        ]
      },
      {
        title: "Common causes",
        items: [
          "Transmission fluid overheating (towing, hills, low fluid)",
          "Low or burnt automatic transmission fluid (where a dipstick/service applies)",
          "Faulty speed sensor, solenoid, or valve body issue",
          "Mechatronic / TCM fault on dual-clutch gearboxes",
          "Wiring or connector corrosion after water exposure"
        ]
      },
      {
        title: "Transmission light vs engine oil light",
        body:
          "A plain red oil-can icon is almost always engine oil pressure, not the gearbox. Transmission warnings usually include a gear shape, AT label, or temperature-in-gear artwork. Do not top up engine oil hoping to clear a transmission light."
      },
      {
        title: "When it is most serious",
        body:
          "Stop and arrange a tow if the car will not engage Drive/Reverse, gears slam violently, fluid is pouring out, or the transmission overheat warning will not clear after a cool-down. Continuing can destroy the gearbox."
      }
    ],
    faqs: [
      {
        question: "What does a transmission warning light look like?",
        answer:
          "Common artwork is a gear outline, a thermometer inside a gear, or a dashboard message naming the transmission. Exact icons vary by brand — check the owner's manual if you are unsure."
      },
      {
        question: "What does a yellow transmission warning light symbol mean?",
        answer:
          "A yellow (amber) transmission warning light symbol usually means a gearbox fault or abnormal AT temperature — not an immediate “stop now” red light, but you should drive gently and get codes scanned soon. Match a gear / AT icon (not the oil can or check-engine outline). If the car is in limp mode, slips, or the overheat message will not clear, minimize driving and consider a tow."
      },
      {
        question: "Can I drive with the transmission light on?",
        answer:
          "If the car still shifts reasonably and no overheat message is present, a short gentle drive to a shop may be OK. If it is stuck in limp mode, slips, or overheats, minimize driving and consider a tow."
      },
      {
        question: "Why did the transmission and check engine lights come on together?",
        answer:
          "Many gearbox faults set powertrain codes that also illuminate the check engine light. Scan both engine and transmission modules before replacing parts."
      },
      {
        question: "Does transmission fluid temperature cause the light?",
        answer:
          "Yes on many automatics. Hard towing, mountain grades, or low fluid can trigger a temperature-related transmission warning. Stop in a safe place, let it cool, and avoid continued heavy load until serviced."
      }
    ],
    related: [
      { href: "/symbols/check-engine-light/", label: "Check Engine Light" },
      { href: "/symbols/oil-pressure-warning-light/", label: "Oil Pressure Warning" },
      { href: "/symbols/battery-warning-light/", label: "Battery Warning Light" },
      { href: "/scenarios/two-warning-lights/", label: "Two lights together" }
    ]
  }
];

export function getGuide(pageSlug: string) {
  return guides.find((guide) => guide.pageSlug === pageSlug);
}

export function getGuideSymbol(guide: SymbolGuide) {
  return symbols.find((symbol) => symbol.slug === guide.symbolSlug);
}
