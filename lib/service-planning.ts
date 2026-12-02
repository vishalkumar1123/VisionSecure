export const servicePlanning: Record<string, string[]> = {
  "cctv-surveillance": [
    "Check entrances, blind spots, night lighting and indoor or outdoor exposure. Choose camera resolution, recording retention and recorder capacity together. Remote viewing needs a compatible recorder and a suitable internet connection.",
    "Test recorded playback, timestamps and user permissions at handover; ask how recordings are exported and who controls remote access."
  ],
  "biometric-attendance": [
    "Fingerprint terminals require staff to touch the reader. Check whether employees can reliably use it in their normal work conditions. Face recognition is contactless. Test the selected device at the planned height and under the lighting people will use. For either option, check enrolment and agree who can access retained attendance records.",
    "For example, an office with early and late shifts can enter a normal check-in and a missed check-out using sample records. At handover, check that the report assigns each entry to the right shift, flags the missing punch and can be exported in a usable format. Agree who reviews corrections and confirm any required payroll export before ordering."
  ],
  "networking-solutions": [
    "Count wired network points, map cable routes and check switch ports, uplinks and PoE requirements. Discuss cable category, termination, labelling and rack space for new or existing LAN installations.",
    "Request point labelling and connectivity checks at handover. Agree the scope of any wireless coverage or server migration separately from wired LAN work."
  ],
  "wifi-mesh-networking": [
    "A wired access point connects back to the network over a cable. With wireless mesh, nodes need a good wireless link to each other as well as to your devices. Some mesh systems also support wired backhaul. If cable routes are impractical, check whether walls and floors allow enough signal between the proposed nodes.",
    "Share the floor plan, wall materials, user count and weak-signal rooms. Agree where to test coverage at handover, how guest access will work and who will keep the administrator credentials. List any new LAN points separately in the quote.",
    "A range extender repeats an existing signal. If the office or home needs coverage across several rooms, compare whether a mesh system or additional wired access points suit the layout before assuming a faster internet plan will solve the problem."
  ],
  "it-support-amc": [
    "List CCTV cameras, recorders, computers and network devices, their condition and existing warranties. Agree preventive visits, fault reporting and remote or onsite support before choosing maintenance cover.",
    "Confirm whether spares, consumables, software licences, data recovery, civil work and third-party faults are included or excluded. Visit frequency and response commitments belong in the written AMC scope. For repair versus replacement, compare the diagnosed fault, equipment condition, supported parts and existing warranty before approving work; an inspection does not guarantee a repair is possible."
  ],
  "server-networking-infrastructure": [
    "For a server room or communications room (comms room) installation, start with a rack layout and a port map. The map should show where incoming cables terminate on the patch panel, which switch ports they connect to and how the uplinks reach the rest of the network.",
    "Share your locality, rack count, equipment you want to keep, current uplinks and an acceptable downtime window. Agree power backup, ventilation and maintenance access. Confirm separately who handles electrical work, migration and any backup or restore checks.",
    "At handover, ask for the agreed rack layout, cable labels, port map and test results. Confirm configuration ownership. Ongoing backup monitoring and software subscriptions need to be listed in the quote if required."
  ],
  "video-door-phone": [
    "A wired video door phone needs a cable route between compatible units. With a Wi-Fi model, check which unit connects wirelessly, whether the entrance has a strong signal and where each unit gets power. Ask which app features or remote door-release options the specific model and lock support.",
    "Share your locality, gate-to-display distance, existing wiring, outdoor exposure and how many indoor screens you need. Include the model of any unit or display you want to keep.",
    "A video door phone and a video doorbell may use different displays, apps and wiring. Confirm the exact model and supported visitor communication features before ordering; a doorbell installation is not automatically included."
],
  "smart-door-locks": [
    "A traditional lock uses a physical key; a digital lock can offer model-specific electronic credentials but also needs power and access management. Share door material, thickness, existing lock dimensions and who needs access. Check the selected model before modifying the door; fitting, credentials and connectivity differ between models.",
    "Ask how users are added or removed and what happens when batteries run low. Confirm the model-specific backup entry method and manufacturer maintenance instructions before handover."
],
  "home-automation": [
    "In an existing flat, you might start with living-room lights after checking switch wiring, box space and controller compatibility. For a new home, decide which rooms and devices to control before wiring is finalised. Agree where any new switches, controls and network connections will go.",
    "For each room, confirm which wall switches will still work, what you can operate without internet access and who will own the control accounts. List existing devices and any subscriptions before agreeing what can be added later."
],
  "access-control-system": [
    "For a single door, such as an office storeroom, start by listing who needs access. For several doors, such as a reception entrance and an equipment room, define which groups can use each door, when they can enter and which events should appear in entry logs.",
    "Check that the existing door and lock work with the proposed controller, power supply and RFID or biometric reader. Before installation, agree who issues and revokes credentials, what should happen during a power failure and which logs the equipment can report."
],
  "speaker-solutions": [
    "Speech announcements need intelligibility, while background music has different coverage and sound requirements. Share room dimensions, background noise and whether the priority is speech, announcements or music. Speaker position, zones, amplifier capacity and cable routes should be planned together.",
    "Agree an audibility check in the intended listening areas. A general PA installation is not a certified emergency voice alarm or fire evacuation system; any life-safety requirement needs a separately assessed specification."
],
  "glass-break-alarm-system": [
    "A glass-break detector looks for signs of breaking glass; an entry contact detects a door or window opening. They address different events and are not interchangeable. Identify the glazing, entry points and existing alarm panel. Detector suitability depends on the selected model, glass type, mounting position and surroundings; do not assume every sensor covers every window.",
    "Confirm panel compatibility, alert destinations and a manufacturer-approved functional test. Agree maintenance and false-alarm checks; avoid testing by breaking glass."
],
  "emergency-alarm-system": [
    "For example, an office might need an authorised receptionist to raise an alert, staff to hear or see it in the work area and a designated colleague to acknowledge it. During an agreed test, check that each intended area receives the alert and that the responsible person knows what to do next.",
    "Share the site layout, proposed trigger points and who needs notification. Check existing panel compatibility, power arrangements and whether any additional notifications are supported.",
    "Agree testing, fault reporting and maintenance responsibilities in writing. A generic emergency alert system does not establish fire-safety compliance or replace a professionally specified fire detection and evacuation system."
],
}
