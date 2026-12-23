---
id: "04"
slug: exo
title: "Knee exoskeleton"
kind: build   # build | proposal | venture: decides which sections the page shows
numeral: "’25"   # big crimson year on the page and on Home
start: "2024-10"
end: "2025-06"   # null = ongoing (shows as Now)
years: [2024, 2025]   # years the Home filter matches
summary: "A knee exoskeleton with a variable stiffness actuator, for seated knee rehabilitation."
tags: ["wearable robotics", "mechanical design", "FEA", "prototyping", "testing"]
brief: |
  This is an engineering design project that aims to create a device with Variable Stiffness Actuators (VSAs) to help patients in knee rehabilitation exercises. This is the capstone project for my Bachelor Degree in Mechanical Engineering at VinUniversity, and a collaboration of four students from different engineering backgrounds.

  I was the main mechanical designer. I designed the mechanical structure in SolidWorks and validated it through ANSYS stress and strain simulations.

  We made two physical prototypes with CNC-lathed aluminum shafts and laser-cut acrylic beams, and revised the design to address tolerance and deformation issues. Through fitment experiments and geometrical refinements, we improved the motion stability and reduced the structural deflection.

  In the torque test, the device produced a maximum output torque of 8.3 N·m with the leg at 0 degrees and the motors at their furthest positions.
facts:
  type: "Capstone project, BSc Mechanical Engineering, VinUniversity"
  role: "Main mechanical designer"
  team: "4 people"
  dates: "Oct 2024 to Jun 2025"
  tools: "SolidWorks, ANSYS, MATLAB"
  status: "Two prototypes"
images:
  lead: /images/exo/lead.jpg
  detail: /images/exo/detail.jpg
---

## The problem

Knee rehabilitation is an important part of the recovery process for patients after an accident or surgery. This is a slow and inefficient process and requires a lot of support from clinicians. This heavy reliance on clinical expertise not only limits scalability but also places significant strain on healthcare resources.

So our goal was to design a device to replicate the support from clinicians during knee rehabilitation exercises by using Variable Stiffness Actuators.

<table class="rq">
<thead><tr><th>Member</th><th style="width:auto">Responsibility</th></tr></thead>
<tbody>
<tr><td class="r">Supervisor professor</td><td>Provide assistance and guidance for the team. Help members navigate through obstacles to receive the desired result.</td></tr>
<tr><td class="r">Nguyen Duy Quang (me)</td><td>Mechanical design and analysis. Design the core mechanisms and elements of the device.</td></tr>
<tr><td class="r">Member 2</td><td>Manufacturing. In charge of material selections, manufacturing methods and executions.</td></tr>
<tr><td class="r">Member 3</td><td>Electrical design. Responsible for the electrical components, with a focus on EMG signal processing and data gathering.</td></tr>
<tr><td class="r">Member 4</td><td>AI application. Focus on training the AI model to predict the angle output from inputs of EMG signals.</td></tr>
</tbody>
</table>

## Initial research

Approaching this project, the team first examined current VSA designs via <a href="#ap-review">scientific entries</a> to identify the key features of VSAs.

<table class="rq">
<thead><tr><th>Key characteristic</th><th style="width:auto">Description</th></tr></thead>
<tbody>
<tr><td class="r">Adjustable stiffness</td><td>The rotational stiffness of the device is usually dynamically adjusted.</td></tr>
<tr><td class="r">Elastic components</td><td>Usually a spring acts as the main elastic component. It ensures smooth, flexible movements.</td></tr>
<tr><td class="r">Motors</td><td>Dynamic stiffness control by two motors, or one motor and one return spring.</td></tr>
<tr><td class="r">Control and sensing</td><td>Real-time sensing for immediate responsiveness.</td></tr>
</tbody>
</table>

From the literature review, one VSA design stood out for its simplicity and high efficiency, the modular MACCEPA by Bacek et al. (2018) <a href="#ch-references">[1]</a>. With the suggestion and guidance of our supervising professor, I chose the same MACCEPA architecture for our device.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge Bacek's MACCEPA"><img src="/images/exo/bacek.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ MACCEPA + PEA design principle</b>This is the design principle of Bacek et al. (2018). Image: Bacek et al. (2018)</p>
</figure></div>

## Ideation

Inspired by the design of Bacek et al. (2018), our team decided on the main components of our device. As the main Mechanical Designer, my responsibilities revolved around investigating and deciding on the mechanisms, and choosing suitable springs and motors.

<table class="rq">
<thead><tr><th>Element of our device</th><th style="width:auto">Description</th></tr></thead>
<tbody>
<tr><td class="r">Beams</td><td>Consists of 3 main beams: the thigh, leg and drive beams.</td></tr>
<tr><td class="r">Elastic components</td><td>A tension spring is attached between the drive beam and the leg beam.</td></tr>
<tr><td class="r">Motors</td><td>Two high-torque stepper motors control the stiffness.</td></tr>
<tr><td class="r">Principle</td><td>One motor controls the drive beam angle, and another adjusts the spring position.</td></tr>
<tr><td class="r">Sensing</td><td>EMG sensors get the electrical signals when the user moves their legs.</td></tr>
<tr><td class="r">Machine learning</td><td>The AI model receives EMG signals as inputs and gives out the corresponding angle of the user's leg.</td></tr>
</tbody>
</table>

## Mechanical design

After experimenting with different mechanical approaches in SolidWorks, along with the guidance of our professor, our team decided that we would use two sets of ball screws that convert the rotational motions of the motors to linear motions. The linear motions are then used to control the angle of the drive beam through the principle of the crank-slider mechanism.

<div class="shots fit"><figure style="--r:1.472"><button type="button" class="ph cut" aria-label="Enlarge the mechanism design"><img src="/images/exo/principle.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Mechanism design</b>Ball screw 1 swings the drive beam, and ball screw 2 moves the spring pin along it, which changes the tension in the spring. Diagram: our team</p>
</figure></div>

## Analysis and simulation

From the design, I created a <a href="#ap-model">quasi-static model</a> to help calculate the output torque of the device based on the positions of the motors and the leg's angle. I also used MATLAB and <a href="#ap-fea">ANSYS</a> to create a simulation of the device to better understand the torque relationship and the beam strength.

<div class="shots fit"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque-control equation"><img src="/images/exo/equations.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque-control equation</b>These are the equations for the output torque of the device. Diagram: me</p>
</figure><figure><button type="button" class="ph cut" aria-label="Enlarge the MATLAB simulation"><img src="/images/exo/step-01.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ MATLAB simulation</b>It shows the spring force, the moment from the leg’s weight and the output torque for a set of ball screw positions and a leg angle. Plot: me</p>
</figure></div>

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the ANSYS simulation"><img src="/images/exo/step-02.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ ANSYS simulation</b>This is the total deformation of the drive beam in ANSYS. Render: me</p>
</figure></div>

## Prototyping

With the high fidelity design, our team started working on the physical prototype. The beams were made by laser cutting plastics. The shafts were made by lathing using CNC machines. Other elements were bought or 3D printed.

<div class="shots fit"><figure style="--r:1"><button type="button" class="ph cut" aria-label="Enlarge prototype 1.0"><img src="/images/exo/step-03.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Prototype 1.0</b>It has the 5 mm acrylic beams. It could not be assembled because of the tolerance. Photo: our team</p>
</figure><figure style="--r:1"><button type="button" class="ph cut" aria-label="Enlarge prototype 1.0 from above"><img src="/images/exo/prototype-1-top.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Prototype 1.0 from above</b>The beams are laser-cut acrylic, and the shafts are CNC-lathed aluminum. Photo: our team</p>
</figure></div>

<table class="rq">
<thead><tr><th>Problem</th><th style="width:auto">Solution</th></tr></thead>
<tbody>
<tr><td class="r">Velcro strap: the 3D printed strap was too brittle, and the location of the strap was not user friendly.</td><td>Convert the strap to acrylic plates. Relocate the strapping point.</td></tr>
<tr><td class="r">Tolerance: the tolerance on the first prototype was so loose that its parts could not be assembled.</td><td>Cut a plate with holes of different sizes to test the tolerance. Use tapes to test the tolerance of the metal shafts. 3D print parts in different sizes to test.</td></tr>
<tr><td class="r">Beams: the 5 mm acrylic plates were too flexible, and on the second prototype the 10 mm beams bent out of plane from the spring's pull.</td><td>Make the beams with 10 mm acrylic plates, then add another 10 mm plate to the beams that bent.</td></tr>
</tbody>
</table>

<div class="shots fit"><figure style="--r:1"><button type="button" class="ph cut" aria-label="Enlarge the failed parts"><img src="/images/exo/detail.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Failed parts</b>These are the laser-cut beams and plates, the 3D-printed mounts, the lathed shafts and two tolerance test plates. Photo: our team</p>
</figure><figure style="--r:1"><button type="button" class="ph cut" aria-label="Enlarge the tolerance test plates"><img src="/images/exo/step-04.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The tolerance test plates</b>The holes come in a range of sizes, to find the fit that holds the bearings without play. Photo: our team</p>
</figure></div>

<div class="shots fit"><figure style="--r:0.75"><button type="button" class="ph cut" aria-label="Enlarge prototype 2.0"><img src="/images/exo/prototype-2.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Prototype 2.0 (final)</b>The device is strapped to the side of the leg, with the thigh beam above the knee and the leg beam below it. Photo: our team</p>
</figure></div>

## Final design

<div class="shots fit"><figure style="--r:1.349"><button type="button" class="ph cut" aria-label="Enlarge the final mechanical design"><img src="/images/exo/cad.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Final mechanical design</b>The thigh beam is on the left, the drive beam pivots at the knee, and the spring runs down to the leg beam. CAD: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:1.778"><div class="ph still vid"><iframe src="https://www.youtube-nocookie.com/embed/K6g3fxgte2Q" title="Capstone Demonstration" style="aspect-ratio:1.778" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<p class="cap"><b>↓ Demonstration</b>This is our capstone demonstration of the device. Video: our team</p>
</figure></div>

## Result

<h3 class="sub">Output torque</h3>

After the final prototype was made, the team conducted a <a href="#ap-torque">torque test</a> to find the maximum output torque of the device. The test was set up as follows.

<div class="shots fit"><figure style="--r:0.75"><button type="button" class="ph cut" aria-label="Enlarge the torque test"><img src="/images/exo/torque-rig.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque test</b>The device is clamped to the table, and a thread holds the leg beam at a fixed angle. Photo: our team</p>
</figure><figure style="--r:0.916"><button type="button" class="ph cut" aria-label="Enlarge the torque results"><img src="/images/exo/step-07.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque results (N·m)</b>The torque peaks with the leg at 0° and drops as the leg angle grows. Chart: our team</p>
</figure></div>

The test results show that the device can produce the maximum torque of 8.3 N·m when the user's leg is at 0 degrees (perfectly vertical) and the motors are at the furthest positions. The output torque is 0 N·m when the drive beam and the leg beam are close.

<div class="shots fit"><figure style="--r:1.778"><div class="ph still vid"><iframe src="https://www.youtube-nocookie.com/embed/wFRBSeJUs7s" title="Capstone Test Run" style="aspect-ratio:1.778" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<p class="cap"><b>↓ Test run</b>This is a test run of the device. Video: our team</p>
</figure></div>

<table class="rq">
<thead><tr><th>Result</th><th>Number</th><th style="width:auto">Note</th></tr></thead>
<tbody>
<tr><td class="r">Maximum torque, leg at 0°</td><td class="t">8.3 N·m</td><td>With the motors at their furthest positions</td></tr>
<tr><td class="r">Drive beam close to the leg beam</td><td class="t">0 N·m</td><td>Hence with the leg at 90°, horizontal, the device would not provide torque. 90° was not one of the tested angles.</td></tr>
<tr><td class="r">Leg angles tested</td><td class="t">0°, 30°, 45°, 60° and 75°</td><td>Each angle was tested with different motor positions</td></tr>
</tbody>
</table>

<h3 class="sub">Structure</h3>

In the FEA, the maximum stress in the drive beam stayed well below the yield strength of the acrylic (45 MPa). In the leg beam, the stresses were spread across the thicker profile and stayed below the allowable stress limits, and the strain results confirmed that the 10 mm thickness was sufficient to limit flexing in the plane of the beams.

After we reinforced the second prototype, its beams kept their structural integrity under the test loads, with no significant bending or misalignment. The improved shaft fits gave smoother rotation and less backlash.

## Limitations

<h3 class="sub">Known limitations</h3>

- There were no in-vivo or clinical trials, and no long-term studies of biomechanical safety.
- There was no extended fatigue or durability testing beyond the static and quasi-static ANSYS simulations.
- The device is made of CNC-machined aluminum and acrylic, which works for testing but is not suited to long-term use.
- I did not work on the control system of the device.

<h3 class="sub">Overlooked limitations</h3>

- The FEA was planar, in the plane of the beams. One end of a shaft sits in a hole in the beam, and the spring pulls on the other end of the shaft. So the torque acts out of that plane and bends the beam at a right angle to the direction in the FEA. The FEA missed this bending, which we only found on the second prototype, so we reinforced it.
- The part drawings are not approved to GD&T standards.
- The torque of the device was calculated, but its stiffness was not.

## Takeaways

This project was a valuable experience that allowed me to collaborate with students from other engineering backgrounds and provided me with hands-on engineering design experience. The engineering design process, from examining the problem, research, ideation, design and prototyping to testing, was conducted methodically, and it helped me get a better sense of engineering design.

<table class="rq">
<thead><tr><th>Key learning</th><th style="width:auto">Description</th></tr></thead>
<tbody>
<tr><td class="r">Engineering system design</td><td>The full engineering design process, with hands-on experience in every phase of the design process.</td></tr>
<tr><td class="r">Mechanical design</td><td>I improved my knowledge of mechanical design, from creating CAD models and running simulations to rapid prototyping and testing.</td></tr>
<tr><td class="r">Interdisciplinary collaboration</td><td>I communicated with and supported people from other backgrounds, and we worked together to finish the project.</td></tr>
</tbody>
</table>

## Appendix

<details id="ap-model"><summary>[1] 05 Analysis and simulation: Quasi-static model</summary>
<p class="tx">The two actuated inputs A and B adjust the spring's attachment points, while the leg angle σ defines the joint configuration. Constants C, l, r and ψ fix the mechanism's dimensions.</p>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the quasi-static model"><img src="/images/exo/dynamic-model.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The quasi-static model</b>A, B and σ are the inputs, and C, l, r and ψ are constants. Diagram: me</p>
</figure></div>
<div class="eq"><math display="block"><msub><mi>τ</mi><mi mathvariant="normal">out</mi></msub><mo>=</mo><mfrac><mrow><mi>k</mi><mi>C</mi><mi>B</mi><mi>sin</mi><mo>⁡</mo><mo>(</mo><mi>α</mi><mo>)</mo><mo>(</mo><msub><mi>L</mi><mi mathvariant="normal">s</mi></msub><mo>−</mo><msub><mi>L</mi><mn>0</mn></msub><mo>)</mo></mrow><mrow><msub><mi>L</mi><mi mathvariant="normal">s</mi></msub></mrow></mfrac><mo>−</mo><mi>m</mi><mi>g</mi><mfrac><mrow><mi>C</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mi>sin</mi><mo>⁡</mo><mi>σ</mi><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mi>m</mi><msup><mi>C</mi><mn>2</mn></msup><mover><mi>σ</mi><mo>¨</mo></mover></math></div>
<div class="eq"><math display="block"><mi>α</mi><mo>=</mo><mn>270°</mn><mo>−</mo><mi>arccos</mi><mo>⁡</mo><mrow><mo>(</mo><mfrac><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>+</mo><msup><mi>r</mi><mn>2</mn></msup><mo>+</mo><msup><mi>l</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><mi>A</mi><mi>r</mi></mrow></mfrac><mo>)</mo></mrow><mo>−</mo><mi>ψ</mi><mo>−</mo><mi>σ</mi></math></div>
<div class="eq"><math display="block"><msub><mi>L</mi><mi mathvariant="normal">s</mi></msub><mo>=</mo><msqrt><msup><mi>C</mi><mn>2</mn></msup><mo>+</mo><msup><mi>B</mi><mn>2</mn></msup><mo>−</mo><mn>2</mn><mi>C</mi><mi>B</mi><mi>cos</mi><mo>⁡</mo><mi>α</mi></msqrt></math></div>
<p class="tx">The first term computes elastic torque from the spring's stiffness <math><mi>k</mi></math>, pre-tension <math><msub><mi>L</mi><mn>0</mn></msub></math> and moment arm, the second subtracts the gravitational moment, and the third adds the inertial contribution. Together, these equations enable real-time calculation of joint torque as a function of actuator positions and knee kinematics.</p>
</details>

<details id="ap-fea"><summary>[2] 05 Analysis and simulation: FEA</summary>
<p class="tx">The analysis was planar, in the plane of the beams, and static and quasi-static. Finite element analysis (FEA) was performed using ANSYS on the final 10 mm-thick profiles of the drive, leg and thigh beams. These simulations aimed to verify that the redesigned components could safely withstand the torque and loading conditions derived from the quasi-static model during rehabilitation movements.</p>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the FEA of the drive beam"><img src="/images/exo/step-02.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Deformation of the drive beam</b>This is the total deformation of the drive beam in ANSYS. Render: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the strain in the drive beam"><img src="/images/exo/fea-drive-strain.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Strain in the drive beam</b>This is the strain simulation of the drive beam in ANSYS. Render: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the deformation of the leg beam"><img src="/images/exo/fea-leg.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Deformation of the leg beam</b>This is the deformation simulation of the leg beam in ANSYS. Render: me</p>
</figure></div>
</details>

<details id="ap-torque"><summary>[3] 08 Result: Torque test</summary>
<p class="tx">The force sensor and the end of the leg beam are held together by a thread. The thread is placed so that the leg beam is securely stationed at a certain angle. Here, the output torque is the torque of the tension force in the thread. The force sensor measures the horizontal component of the tension force, 0.21 m below the knee joint. From this, we can calculate the output torque based on the geometry of the set-up.</p>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque test diagram"><img src="/images/exo/step-06.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ How the torque was measured</b>The thread holds the leg beam at a fixed angle, and the force sensor reads the horizontal part of its tension. Diagram: our team</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque table at 0 degrees"><img src="/images/exo/torque-0.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque with the leg at 0°</b>Each cell is the torque in N·m for one pair of ball screw positions, A and B. Table: our team</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque table at 30 degrees"><img src="/images/exo/torque-30.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque with the leg at 30°</b>Each cell is the torque in N·m for one pair of ball screw positions, A and B. Table: our team</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque table at 45 degrees"><img src="/images/exo/torque-45.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque with the leg at 45°</b>Each cell is the torque in N·m for one pair of ball screw positions, A and B. Table: our team</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque table at 60 degrees"><img src="/images/exo/torque-60.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque with the leg at 60°</b>Each cell is the torque in N·m for one pair of ball screw positions, A and B. Table: our team</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the torque table at 75 degrees"><img src="/images/exo/torque-75.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Torque with the leg at 75°</b>Each cell is the torque in N·m for one pair of ball screw positions, A and B. Table: our team</p>
</figure></div>
</details>

<details id="ap-review"><summary>[4] 02 Initial research: Actuator review</summary>
<table class="rq">
<thead><tr><th>Design</th><th>Max stiffness</th><th>Torque</th><th>Weight</th><th>Pros</th><th style="width:auto">Cons</th></tr></thead>
<tbody>
<tr><td class="r">CSEA knee</td><td>240 N·m/rad, fixed</td><td>120 N·m static, 40 N·m dynamic</td><td>3.0 kg</td><td>Proven in transfemoral amputee trials; 120 N·m static and 40 N·m dynamic in 3 kg</td><td>Fixed stiffness at 240 N·m/rad; A clutch locks the motor during stance; delicate alignment</td></tr>
<tr><td class="r">Quasi-passive running exo</td><td>N/A</td><td>47.5 N·m dynamic</td><td>2.47 kg</td><td>Very light at 2.47 kg per leg; 47.5 N·m continuous assist; purely passive, with no power draw</td><td>No active torque control; no stiffness modulation; geared for running, not rehab</td></tr>
<tr><td class="r">SEA knee actuator</td><td>N/A</td><td>80 N·m elastic</td><td>2.1 kg</td><td>80 N·m elastic torque in 2.1 kg; back-drivable series spring</td><td>Single, fixed stiffness; no human-trial data; no energy-recycling assist</td></tr>
<tr><td class="r">Quasi-passive spring knee exo</td><td>239 N·m/rad average user, 328 N·m/rad heavy pilot</td><td>Passive</td><td>7.48 kg</td><td>239–328 N·m/rad support; simple latch-on spring; demonstrated center of mass benefits</td><td>Heavy at 7.48 kg; no active control; torque not specified for the swing phase</td></tr>
<tr><td class="r">Modular MACCEPA + PEA</td><td>0 to 487 N·m/rad</td><td>70 N·m peak</td><td>1.15 kg</td><td>0–487 N·m/rad tune range; 70 N·m peak in 1.15 kg; the parallel spring cuts the motor load</td><td>Three actuators: a motor, a ball screw and a clutch; offline stiffness changes; mechanical complexity</td></tr>
<tr><td class="r">Four-bar FCCA PKOD</td><td>N/A</td><td>46.6 N·m demo, over 50 N·m feasible</td><td>1.08 kg</td><td>10× torque gain from a small motor; very light at 1.08 kg; no clutches or brakes needed</td><td>Fixed spring constant; durability unproven; no in-vivo validation</td></tr>
</tbody>
</table>
<div style="margin-top:16px;display:grid;gap:8px">
<p class="cap"><b>References for this table</b></p>
<p class="cap"><b>CSEA knee</b>E. J. Rouse, L. M. Mooney, and H. M. Herr, "Clutchable series-elastic actuator: Implications for prosthetic knee design," The International Journal of Robotics Research, vol. 33, no. 13, pp. 1611-1625, 2014. <a href="https://doi.org/10.1177/0278364914545673" target="_blank" rel="noopener">doi.org/10.1177/0278364914545673</a></p>
<p class="cap"><b>Quasi-passive running exo</b>G. Elliott, A. Marecki, and H. Herr, "Design of a Clutch-Spring Knee Exoskeleton for Running," Journal of Medical Devices, vol. 8, no. 3, 031002, 2014. <a href="https://doi.org/10.1115/1.4027841" target="_blank" rel="noopener">doi.org/10.1115/1.4027841</a></p>
<p class="cap"><b>SEA knee actuator</b>M. K. Shepherd and E. J. Rouse, "Design and characterization of a torque-controllable actuator for knee assistance during sit-to-stand," in 38th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC), pp. 2228-2231, 2016. <a href="https://doi.org/10.1109/EMBC.2016.7591172" target="_blank" rel="noopener">doi.org/10.1109/EMBC.2016.7591172</a></p>
<p class="cap"><b>Quasi-passive spring knee exo</b>K. Shamaei, M. Cenciarini, A. A. Adams, K. N. Gregorczyk, J. M. Schiffman, and A. M. Dollar, "Effects of exoskeletal stiffness in parallel with the knee on the motion of the human body center of mass during walking," in IEEE International Conference on Robotics and Automation (ICRA), pp. 5557-5564, 2015. <a href="https://doi.org/10.1109/ICRA.2015.7139976" target="_blank" rel="noopener">doi.org/10.1109/ICRA.2015.7139976</a></p>
<p class="cap"><b>Modular MACCEPA + PEA</b>T. Bacek, M. Moltedo, C. Rodriguez-Guerrero, J. Geeroms, B. Vanderborght, and D. Lefeber, "Design and evaluation of a torque-controllable knee joint actuator with adjustable series compliance and parallel elasticity," Mechanism and Machine Theory, vol. 130, pp. 71-85, 2018. <a href="https://doi.org/10.1016/j.mechmachtheory.2018.08.014" target="_blank" rel="noopener">doi.org/10.1016/j.mechmachtheory.2018.08.014</a></p>
<p class="cap"><b>Four-bar FCCA PKOD</b>S. Sahoo, A. Jain, and D. K. Pratihar, "Design and Analysis of a Novel Lightweight, Energy Economic Powered Knee Orthotic Device," Journal of Medical Devices, vol. 13, no. 3, 031003, 2019. <a href="https://doi.org/10.1115/1.4043079" target="_blank" rel="noopener">doi.org/10.1115/1.4043079</a></p>
</div>
</details>

<details id="ap-drawings"><summary>[5] 04 Mechanical design: Part drawings</summary>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the shaft 20-50 drawing"><img src="/images/exo/drawings/shaft-20-50.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Shaft 20-50</b>This is the technical drawing of the shaft 20-50. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the shaft with tip drawing"><img src="/images/exo/drawings/shaft-with-tip.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Shaft with tip</b>This is the technical drawing of the shaft with tip. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the shaft drawing"><img src="/images/exo/drawings/shaft.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Shaft</b>This is the technical drawing of the shaft. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the thigh beam drawing"><img src="/images/exo/drawings/thigh-beam.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Thigh beam</b>This is the technical drawing of the thigh beam. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the strap holder drawing"><img src="/images/exo/drawings/strap-holder.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Strap holder</b>This is the technical drawing of the strap holder. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the strap holder 3 drawing"><img src="/images/exo/drawings/strap-holder-3.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Strap holder 3</b>This is the technical drawing of the strap holder 3. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the strap holder 2 drawing"><img src="/images/exo/drawings/strap-holder-2.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Strap holder 2</b>This is the technical drawing of the strap holder 2. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the spring pin drawing"><img src="/images/exo/drawings/spring-pin.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Spring pin</b>It is 30 mm tall, with a 19.7 mm base and a 6.6 mm hole at its center. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the runner attached, variant 2 drawing"><img src="/images/exo/drawings/runner-attached-variant-2.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Runner attached, variant 2</b>This is the technical drawing of the runner attached, variant 2. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the motor holder drawing"><img src="/images/exo/drawings/motor-holder.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Motor holder</b>This is the technical drawing of the motor holder. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the leg beam drawing"><img src="/images/exo/drawings/leg-beam.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Leg beam</b>This is the technical drawing of the leg beam. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the driver drawing"><img src="/images/exo/drawings/driver.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Driver</b>This is the technical drawing of the driver. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the drive pin drawing"><img src="/images/exo/drawings/drivepin.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Drive pin</b>This is the technical drawing of the drive pin. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the drive beam drawing"><img src="/images/exo/drawings/drive-beam.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Drive beam</b>This is the technical drawing of the drive beam. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the ball bearing buffer drawing"><img src="/images/exo/drawings/ball-bearing-buffer.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Ball bearing buffer</b>This is the technical drawing of the ball bearing buffer. Drawing: me</p>
</figure></div>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the ball bearing buffer 2 drawing"><img src="/images/exo/drawings/ball-bearing-buffer-2.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Ball bearing buffer 2</b>This is the technical drawing of the ball bearing buffer 2. Drawing: me</p>
</figure></div>
</details>

## References

<p class="tx">[1] T. Bacek, M. Moltedo, C. Rodriguez-Guerrero, J. Geeroms, B. Vanderborght, and D. Lefeber, "Design and evaluation of a torque-controllable knee joint actuator with adjustable series compliance and parallel elasticity," Mechanism and Machine Theory, vol. 130, pp. 71-85, 2018.</p>
