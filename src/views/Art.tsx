import Banner from "../components/Banner.tsx";
import Menu from "../components/Menu.tsx";
import Social from "../components/Social.tsx";
import ItemCard from "../components/ItemCard.tsx";
import LinkCard from "../components/LinkCard.tsx";
import Skills from "../components/Skills.tsx";
import Footer from "../components/Footer.tsx";

export default function Home() {
  return (
    <div class="px-4 py-8 mx-auto min-h-screen bg-base-100">
      <button
        type={"button"}
        class="sr-only focus:not-sr-only btn-ghost mt-4 border-0 outline-0"
      >
        <span class={"fixed top-2 left-2"}>
          You may navigate using Vim keybindings.
        </span>
      </button>
      <div class="max-w-screen-md mx-auto flex flex-col items-center justify-center">
        <Menu current="art" />
        <Banner art={true} />
        <div class="max-w rounded-3xl border-2 items-center justify-center flex flex-col mx-auto px-6 py-4 my-3 border-neutral">
          <div class="max-w items-center justify-center flex flex-col mx-auto my-0">
            <div class="relative inline-block">
              <h1 class="text-3xl font-bold my-0 absolute inset-0 text-warning/30 pointer-events-none z-10 whitespace-nowrap [font-variant-caps:small-caps]">
                akhilēśh bālāji
              </h1>
              <h1 class="text-3xl font-bold my-0 text-warning bright-yellow-gradient [font-variant-caps:small-caps]">
                akhilesh balaji
              </h1>
            </div>
            <h1 class="text-xl my-0 text-warning font-serif">
              அகி²லேஶ் பா³லாஜீ
            </h1>
          </div>

          <p class="mt-4 text-justify font-serif">
            நான் செய்யும் கலை பற்றிய பகுதிக்கு வரவேற்கிறேன். நான் ௰௩ ஆண்டுகளாக கர்நாடக இசை
            கற்றுக்கொண்டு வருகிறேன். லயம், ராகம் மற்றும் சாஹித்யம் ஆகியவற்றின் நடுவில் இருக்கும்
            நிலையில், நாத தியானம் செய்வதில் எனக்கு சாந்தி கிடைக்கிறது. <br />
            <br />

            நான் இசையை சமுதாயத்தை ஒன்றாக இணைக்கும் ஒரு தத்துவமாக பார்க்கிறேன்—அது ஒரே
            விஷயத்திற்கு பல தரிசனங்களை அளிக்கிறது. கடவுள், இயற்கை, ஒழுக்கம், அல்லது சமூக
            முன்னேற்றம் ஆகிய எதுவாக இருந்தாலும், இசையில் அவற்றைப் பற்றிய கருத்துகள் உள்ளன.
            அவற்றை ரசிகர்களுக்கு எடுத்துக் காட்டி, அவர்களின் மனதைத் திறப்பது கலைஞர்களின்
            பொறுப்பு. <br />
            <br />

            எனக்கு தீட்சிதர் கீர்த்தனைகளில் குறிப்பாக ஆர்வம் உள்ளது—இப்பாடல்களின் வடிவமைப்பு,
            கட்டமைப்பு மற்றும் சாஹித்யம் அனைத்தும் முழுமை பெற்றவை. <br /> <br />
          </p>

          <p class="my-0">
            <span class="opacity-50 font-serif font-bold">
              Some (Carnatic) listening recommendations.
            </span>
            <ul class="list-disc px-4">
              <li>
                <a
                  href="https://www.youtube.com/watch?v=DBeEDstz0r8"
                  class="link"
                >
                  Chandraśēkharaṁ Āśrayē/V. Raghavan + K.
                  Venkataraman/Kīravāṇī/K-Tripuṭa (M.S. Subbulakshmi)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=nRhk81mKvjY"
                  class="link"
                >
                  Divākara Tanujaṁ/Dīkṣitar/Erukaḷa Kāmbhōji/C-Ēka (Semmangudi
                  Srinivasa Iyer)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=lUlvnUva-R0"
                  class="link"
                >
                  Ārupaḍai Vīḍu/M.P. Sivan/Rāgamālikā/Ādi (multiple naḍai-s)
                  (M.L. Vasanthakumari)
                </a>
              </li>
              <li>
                <a
                  href="https://archive.org/details/DKPDKJRTPJaganmohini"
                  class="link"
                >
                  RTP (Neñjē Ninai Anbē)/Naina Piḷḷai (Pallavi)/Jaganmōhinī +
                  Rāgamālikā/Ādi (Tiśra Naḍai, 2 kaḷai) (D.K. Pattammal + D.K.
                  Jayaraman)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=Ci4gin7yQJA"
                  class="link"
                >
                  Ō Jagadambā/Śyāmā Śāstri/Ānandabhairavī/Ādi (M.S. Subbulakshmi + K.S. Narayanaswami)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=MVDcCbTSRj4&t=5500s"
                  class="link"
                >
                  Śrī Kṛṣṇaṁ Bhaja Mānasa/Dīkṣitar/Janatōḍi/Ādi (2 kaḷai) (M.S. Subbulakshmi)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=VJkrZf-jtZw"
                  class="link"
                >
                Nī Maṭṭumē En Neñjil Nirkkirāy/Perumāḷ Murugan + Aruṇprakāś Kṛṣṇan/Kāpi/C-Rūpaka (T.M. Krishna)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=dVdMYm2hXz0"
                  class="link"
                >
                  Śrī Satyanārāyaṇaṁ/Dīkṣitar/Śivapantuvarāḷi/C-Rūpaka (Semmangudi Srinivasa Iyer)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=BTq3SIBP5uw"
                  class="link"
                >
                RTP (Varada Veṅkaṭaśaila Vihāra)/?/Dhanyāsi + Rāgamālikā/T-Tripuṭa (M.S. Subbulakshmi)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=544rFMCVwPI"
                  class="link"
                >
                  Vaṇḍinam Muralum Cōlai/Toṇḍaraḍippoḍi Āḷvār + ?/Tōḍi/Ādi (M.S. Subbulakshmi)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=f_zYXorgEPQ"
                  class="link"
                >
                Sogasu Jūḍa Taramā/Tyāgabrahmam/Kannaḍa Gauḷa/C-Rūpaka (T.M. Krishna)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=D5mM-Kz-7XU&t=4790s"
                  class="link"
                >
                RTP (Veṅkaṭaramaṇa Saṅkaṭaharaṇa)/?/Sarasāṅgī + Rāgamālikā/T-Tripuṭa (2 kaḷai) (Mani Krishnaswami)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=dqiscV6drCI"
                  class="link"
                >
                RTP (Ānandapūrṇa Bōdō'haṁ Śivō'haṁ Satatam)/?/Kīravāṇī + Rāgamālikā/M-Tripuṭa (2 kaḷai) (Semmangudi Srinivasa Iyer)
                </a>
              </li>
            </ul>
          </p>
        </div>

        <LinkCard
          title="select renditions"
          empty=""
          items={[
              {
                title: "Saundararājaṁ Āśrayē/Muttusvāmi Dīkṣitar/Bṛndāvana Sāraṅga/C-Rūpaka (2 kaḷai)",
                href: "https://www.youtube.com/watch?v=pIXe8dMxz6M",
                date: "Aug 2026",
              },
              {
                title: " Bālāmbikayā Kaṭākṣitō'haṁ/Muttusvāmi Dīkṣitar/Śrīrañjanī/Ādi",
                href: "https://www.youtube.com/watch?v=qPCiQvrSn94",
                date: "Aug 2026",
              }
          ]}
        />

        {/*<Social layout="flex" />*/}

        {/* <ItemCard */}
        {/*   title="As a Listener of Music" */}
        {/*   items={[ */}
        {/*     { */}
        {/*       institution: "JNCASR", */}
        {/*       sideInfo: "Student Researcher", */}
        {/*       location: "Bengaluru, KA, India", */}
        {/*       start: "Jan 2024", */}
        {/*       end: "Present", */}
        {/*       important: true, */}
        {/*       details: */}
        {/*         "Mentor: Prof. Vidhyadhiraja Sudhindra. Working on quantum error correction using the Lindbladian master equation formalism to analyze the effectiveness of quantum low density parity check codes implemented in cluster state quantum computers.", */}
        {/*     }, */}
        {/*   ]} */}
        {/* /> */}

        {/* <Counter count={count} /> */}
        <Footer />
      </div>
    </div>
  );
}
