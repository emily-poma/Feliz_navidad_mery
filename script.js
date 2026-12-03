const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeakjezk";

// Datos personalizados de los 24 días para María (MeryFusi / Fer)
const adventDays = [
    {
        day: 1,
        category: "MeryFusi y Fer",
        title: "Para mi hermana más sensible y querida",
        photo: "fotos/foto1.jpg",
        photoCaption: "Arreglada para una salida, luciendo bellísima como siempre.",
        message: `Mi querida MeryFusi / Fer:\n\nHoy arranca diciembre y quise hacerte este calendario porque eres una de las personas que más quiero y más cuido en este mundo. Tienes un corazón tan grande para dar, y a veces duele ver que otros no saben cuidarlo como mereces.\n\nPor eso siempre vas a tener en mí a alguien que te quiere proteger, acompañarte y recordarte lo valiosa que eres.`,
        quote: "«Tienes un corazón enorme, Mery, y mereces que te amen con la misma verdad con la que tú entregas todo.»",
        question: "¿Cómo te sientes hoy al empezar diciembre, Fer?"
    },
    {
        day: 2,
        category: "Mi Refugio",
        title: "Mi mayor confidente en la vida",
        message: `No sabes cuánto significa para mí poder contarte cualquier cosa sabiendo que jamás saldrá de ti. Cuando me rompieron el corazoncito por primera vez, corrí a llorarte y tú fuiste mi mayor refugio.\n\nEres la hermana más confiable que tengo. Contigo me siento segura para desahogarme, reír o pedirte apoyo cuando toca cubrirnos la espalda una a la otra.`,
        quote: "«Cuando el mundo pesa, tener a Mery de refugio lo cambia todo.»",
        question: "¿Qué es lo que más te gusta de nuestra complicidad como confidentes?"
    },
    {
        day: 3,
        category: "Cómplices",
        title: "La selfie con el vasito de cerveza",
        photo: "fotos/foto2.jpg",
        photoCaption: "Cuando descubriste que si tenia fotos con Junior y dijiste vez q si tienes fotos.",
        message: `¡Cómo me acuerdo de este día! A mí casi no me gusta tomarme muchas fotos, y ese día descubriste que tenía un montón de fotos con Junior y de una sacaste selfie conmigo sentada y me diste un vasito de cerveza.\n\nEsos momentos improvisados contigo son puro oro y risas.`,
        quote: "«Contigo hasta lo inesperado se vuelve un recuerdo inolvidable.»",
        question: "¿Te acuerdas qué te dio más risa ese día cuando revisaste mi galería?"
    },
    {
        day: 4,
        category: "La Bella Durmiente",
        title: "Nuestra bella durmiente de la casa",
        message: `En esta casa todos sabemos quién es la oficial "bella durmiente" cuando le da sueño. Te puedes quedar dormida en cualquier momento y verte tan tranquila.\n\nPero cuando despiertas y sacas tu lado alegre, risueño y ocurrente, llenas todo de energía.`,
        quote: "«La bella durmiente cuando descansa, y el alma de la fiesta cuando despierta.»",
        question: "Confiesa: ¿cuál es el lugar más raro o cómodo donde te has quedado dormida?"
    },
    {
        day: 5,
        category: "Aventuras",
        title: "Bajo la cascada en octubre del 2024",
        photo: "fotos/foto3.jpg",
        photoCaption: "Octubre 2024: de espaldas bajo la cascada con tus amigos de allá.",
        message: `Esta foto me la pediste guardar en octubre del 2024, cuando aún estabas lejos de aquí, disfrutando de una salida con tus amigos bajo esa cascada.\n\nMe encanta verte disfrutar, sentir el agua y vivir momentos libres con la gente que te quiere bien.`,
        quote: "«Aun en la distancia, siempre guardo tus momentos más bonitos.»",
        question: "¿Qué sentiste al estar ahí bajo la cascada ese día de octubre?"
    },
    {
        day: 6,
        category: "Sazón y Hogar",
        title: "La reina de la guatita más rica",
        message: `Si hay algo en este mundo que amo que prepares es la guatita. ¡Qué rica guatita haces, Mery! Es mi comida preferida sin dudarlo.\n\nCocinas riquísimo y siempre le pones ese toque especial que hace que comer lo que preparas sea un festín.`,
        quote: "«La guatita de mi hermana es un manjar que nadie iguala.»",
        question: "¿Cuál es tu secreto para que la guatita te salga tan deliciosa?"
    },
    {
        day: 7,
        category: "Vacaciones en Zhoray",
        title: "La foto con el filtro chistoso en febrero",
        photo: "fotos/foto4.jpg",
        photoCaption: "Febrero 2025 en Zhoray: con el filtro de boca grande y ojos chistosos.",
        message: `En febrero del 2025 me fui de vacaciones donde mi tía en Zhoray, donde tú estabas cuidando a su hijo, y te enfoqué sentada detrás de mí con ese filtro chistoso de boca grande y ojos locos.\n\nQué risa me da ver esa foto, porque muestras esa faceta súper divertida y espontánea que tienes.`,
        quote: "«Ni con filtros chistosos dejas de ser la más fotogénica.»",
        question: "¿Qué fue lo que más disfrutaste de esos días en Zhoray?"
    },
    {
        day: 8,
        category: "Limpieza a Full",
        title: "La más estricta con la limpieza de la casa",
        message: `De todas mis hermanas, tú eres la más estricta cuando se trata de orden y limpieza. Aunque pases en Vilca y no vengas tan seguido, cuando vienes un fin de semana corres a limpiar la casa a full.\n\nY lo más gracioso es que siempre encuentras algo qué limpiar o qué botar. ¡Nadie se te escapa!`,
        quote: "«Si Mery llega de fin de semana, la casa queda reluciente.»",
        question: "¿Qué es lo primero que ves apenas entras a la casa que te dan ganas de ordenar?"
    },
    {
        day: 9,
        category: "Locuras de Hermanas",
        title: "Con Sofía y las javas de cerveza",
        photo: "fotos/foto5.jpg",
        photoCaption: "Tú y Sofía riendo con una java de cerveza cada una en plena locura.",
        message: `¡Qué locura tan divertida esta foto! Tú y Sofía con una java de cerveza cada una, felices y riendo a carcajadas.\n\nA veces se mandan cada ocurrencia que nos deja a todos muertos de risa, y verlas disfrutar así juntas es buenísimo.`,
        quote: "«Las risas y las ocurrencias entre hermanas no tienen precio.»",
        question: "¿Cómo empezó exactamente esa locura con Sofía ese día?"
    },
    {
        day: 10,
        category: "Corazón de Niñera",
        title: "La mejor niñera y el amor de los bebés",
        message: `Todos los niños y bebés te aman, Mery. Eres la mejor niñera que conozco y sé que cuando cualquier chiquito está bajo tu cuidado está en las mejores manos.\n\nTienes una paciencia y una ternura natural que me hacen estar segura de que el día de mañana serás una gran mamá.`,
        quote: "«Los niños saben reconocer de inmediato un corazón noble.»",
        question: "¿Qué es lo que más te derrite cuando cuidas a un bebé o a un niño?"
    },
    {
        day: 11,
        category: "Años Atrás",
        title: "Videollamada desde junio del 2022 con Samuelito",
        photo: "fotos/foto6.jpg",
        photoCaption: "Junio 2022: videollamada con mi mamá y tú con Samuelito, aún tan jovencita.",
        message: `Mirar esta captura de videollamada de junio del 2022 con mi mamá me conmueve mucho. Ahí estabas con Samuelito —el hijo de mi tía a quien cuidaste y casi criaste—, tan jovencita y ya lejos de casa.\n\nAdmiro la madurez y el cariño con el que asumiste ese rol desde tan joven.`,
        quote: "«Cuidar a Samuelito con tanto amor demostró lo grande que es tu corazón.»",
        question: "¿Qué recuerdas de esa etapa cuidando a Samuelito?"
    },
    {
        day: 12,
        category: "Belleza y Carisma",
        title: "Bellísima, rizada y la reina de TikTok",
        message: `Eres morenita, con ese cabello negro intenso, medio rizado y grueso que te queda espectacular, y una belleza que deja a todos enamorados.\n\nAdemás, eres la más fotogénica y la de los TikToks uff. Cuando estudiamos, tus compañeros hasta me decían "mini Mery" porque eras súper popular y querida por todos.`,
        quote: "«Tu carisma, tu cabello y tu sonrisa brillan donde sea que vayas.»",
        question: "¿Cuál es tu estilo de cabello o TikTok favorito?"
    },
    {
        day: 13,
        category: "De Modelo",
        title: "En las gradas de la casa de nuestros abuelos",
        photo: "fotos/foto7.jpg",
        photoCaption: "Posando en las gradas de la casa de nuestros abuelos como toda una modelo.",
        message: `Aquí estás posando en las gradas de entrada de la casa de nuestros abuelos y pareces literal una modelo de revista.\n\nQué hermosa te ves, Mery. A veces no te das cuenta de lo brillante que eres, pero yo te veo siempre así de radiante.`,
        quote: "«En cualquier rincón, tu presencia llama la atención por lo bonita que eres.»",
        question: "¿Te imaginabas que esa foto en las gradas saldría tan de modelo?"
    },
    {
        day: 14,
        category: "Metas y Sueños",
        title: "Tu esfuerzo para entrar a la Universidad",
        message: `Sé que estás luchando por entrar a la U y que a veces sientes presión por ser la segunda hermana y ver que los demás ya ingresaron. Pero quiero que sepas que yo veo tu esfuerzo y no te juzgo jamás.\n\nCada quien tiene su propio tiempo, Fer. Vas a lograrlo a tu ritmo y yo voy a estar aquí apoyándote.`,
        quote: "«Tu proceso es tuyo, Mery; no te compares, sigue luchando por tus sueños.»",
        question: "¿Cómo puedo animarte o ayudarte en tu preparación para entrar a la U?"
    },
    {
        day: 15,
        category: "Día Especial",
        title: "En la boda de nuestra hermana mayor Dany",
        photo: "fotos/foto8.jpg",
        photoCaption: "Tú, Sofía, Valentina chiquita y Dany de blanco en un día inolvidable.",
        message: `Esta foto de la boda de Dany —contigo, Sofía, Valentina chiquita y Dany de blanco— es muy especial para mí.\n\nAunque yo no pude ir por ciertas circunstancias, verlas ahí tan bonitas acompañando a nuestra hermana mayor en su día me llenó de alegría.`,
        quote: "«Estar presentes en los momentos importantes de quienes amamos nos une más.»",
        question: "¿Cuál fue tu momento favorito de la boda de Daniela?"
    },
    {
        day: 16,
        category: "Corazón Libre",
        title: "Entre la soltería y el «mi corazón»",
        message: `Me causa tanta gracia cuando andas diciendo que estás feliz en tu soltería y que no te quieres enamorar de nadie más, pero por ahí me cuentas que hay alguien tratando de conquistarte y hasta le dices "mi corazón" aunque aún no sean nada.\n\nSolo te pido algo, Mery: cuídate mucho y no dejes que nadie juegue con ese corazón tan bonito que tienes.`,
        quote: "«Tu corazón es un tesoro; solo déjalo en manos que sepan cuidarlo.»",
        question: "¿Qué tiene que demostrar alguien para ganarse de verdad el corazón de Mery?"
    },
    {
        day: 17,
        category: "14 de Mayo",
        title: "Cumpleaños compartido con nuestra mamá",
        photo: "fotos/foto9.jpg",
        photoCaption: "14 de mayo: tú con una pizza y mi mamá con su ramo de rosas.",
        message: `Compartir el cumpleaños el 14 de mayo con nuestra mamá es algo mágico. En esta foto tú sostienes una pizza y mi mamá su ramo de rosas que le dimos por su día.\n\nCelebrarlas juntas siempre es doble motivo de alegría en la casa.`,
        quote: "«El 14 de mayo celebramos a nuestra mamá y a una hija que es un regalo.»",
        question: "¿Qué es lo que más te gusta de cumplir años el mismo día que nuestra mamá?"
    },
    {
        day: 18,
        category: "Desde Vilca",
        title: "A pesar de la distancia de Vilca",
        message: `Sé que ahora estás allá en Vilca con mi papá y no vienes tan seguido como quisiéramos. Pero la distancia no cambia lo que somos.\n\nSiempre que necesites algo —un consejo, una ayuda o simplemente desahogarte—, aquí estoy para ti, hermana.`,
        quote: "«Aunque estés en Vilca, nuestro cariño acorta cualquier distancia.»",
        question: "¿Qué es lo que más extrañas de venir acá cuando estás en Vilca?"
    },
    {
        day: 19,
        category: "Épocas del Cole",
        title: "Madrina de deportes en el colegio",
        photo: "fotos/foto10.JPG",
        photoCaption: "Elegida madrina de deportes en tu curso, con ese vestidito negro tan bonito.",
        message: `Qué lindo recuerdo del colegio cuando te eligieron madrina de deportes en tu curso y saliste con ese vestidito negro tan bonita.\n\nDesde siempre destacabas por tu carisma, tu estilo y lo bien que te llevabas con todos.`,
        quote: "«Desde el colegio ya brillabas con luz propia.»",
        question: "¿Cómo te sentiste cuando te eligieron madrina de deportes?"
    },
    {
        day: 20,
        category: "Cocina y Risas",
        title: "La lasaña del cumpleaños de la prima Susy",
        photo: "fotos/foto11.jpeg",
        photoCaption: "Selfie con la prima Susy, el primo Joaquín, el tío Franklin y yo comiendo la lasaña.",
        message: `¡Qué risa nos dimos preparando esa lasaña para el cumpleaños de nuestra prima Susy! Nos salió riquísima y mientras la hacíamos nos reímos un montón.\n\nEn esta selfie sales tú adelante con Susy, Joaquín, el tío Franklin y yo disfrutando el resultado.`,
        quote: "«Cuando cocinamos y reímos juntos, la comida sabe el doble de rica.»",
        question: "¿Qué fue lo más gracioso que pasó mientras preparábamos esa lasaña?"
    },
    {
        day: 21,
        category: "Madrina Orgullosa",
        title: "Con tu ahijado Lucas saliendo de misa",
        photo: "fotos/foto12.jpg",
        photoCaption: "Tú y Luquitas en las gradas saliendo de misa, como su madrina querida.",
        message: `Qué bonita foto contigo y Luquitas en las gradas saliendo de misa. Ser la madrina de Lucas es un rol muy especial y sé que lo quieres con todo tu corazón.\n\nSiempre vas a estar ahí para acompañarlo y quererlo como a un hijo más.`,
        quote: "«Ser madrina es guiar, proteger y amar con el alma.»",
        question: "¿Qué promesa le haces a tu ahijado Lucas para su vida?"
    },
    {
        day: 22,
        category: "Dulces Momentos",
        title: "Soplando las velas con fresas y chantilly",
        photo: "fotos/foto13.jpg",
        photoCaption: "Cumpleaños con mi mamá, el pastel y las fresitas con crema chantilly de chocolate.",
        message: `Qué hermoso recuerdo soplando las velas del pastel en el cumpleaños de ustedes, rodeados de las vasijitas de fresas con crema chantilly de chocolate que hice porque ambas aman el dulce.\n\nVerlas sonreír y pedir deseos juntas me hizo muy feliz.`,
        quote: "«Endulzar los días de quienes amamos es una de las mejores formas de querer.»",
        question: "¿Qué deseo pediste al soplar esas velas?"
    },
    {
        day: 23,
        category: "Niña Consentida",
        title: "Acurrucada con mi mamá como niña chiquita",
        photo: "fotos/foto14.png",
        photoCaption: "Llegando de Vilca a treparte encima de mi mamá: «¿Cómo que ingrata?».",
        message: `Esta foto me derrite el corazón. Viniste de Vilca un fin de semana, mi mamá te había dicho "ingrata", y tú llegaste a la casa y te le trepaste encima en el sofá diciendo "¿Cómo que ingrata, por qué ingrata?", pareciendo una niña chiquita de nuevo.\n\nPor más que crezcas, siempre serás la niña consentida que abraza a su mamá.`,
        quote: "«Nunca eres demasiado grande para acurrucarte en los brazos de mamá.»",
        question: "¿Te acuerdas de la cara de mi mamá cuando te trepaste así de repente?"
    },
    {
        day: 24,
        category: "Feliz Navidad, Mery",
        title: "¡Feliz Navidad, MeryFusi! 🎄✨",
        photo: "fotos/foto15.jpg",
        photoCaption: "Dany, Mateo (nuestro único hermano varón) y tú posando juntos en el parque.",
        message: `¡Llegamos al día 24, mi querida MeryFusi / Fer!\n\nMirar esta foto contigo, Dany y Mateo en el parque me recuerda lo valiosa que es nuestra familia. Gracias por ser mi confidente, mi refugio, mi hermana confiable y alguien tan especial para todos.\n\nQue esta Navidad te llene de paz, que nunca te falte alegría, que cumplas tu sueño de entrar a la U y que siempre estés rodeada de gente que cuide tu corazón.\n\n¡Feliz Navidad, Mery! Te quiero muchísimo y aquí estoy siempre para ti.`,
        quote: "«Para mi confidente y hermana querida. Con todo mi amor, Emily.»",
        question: "Déjame aquí tu mensaje o deseo de Navidad para mí y para toda la familia:"
    }
];

// Estado guardado en localStorage (claves exclusivas de María)
let openedDays = JSON.parse(localStorage.getItem("maria_advent_opened")) || [];
let savedReplies = JSON.parse(localStorage.getItem("maria_advent_replies")) || {};
let previewMode = false;
let secretClicks = 0;
let currentActiveDay = null;

// Referencias DOM
const grid = document.getElementById("calendar-grid");
const modalOverlay = document.getElementById("modal-overlay");
const closeModalBtn = document.getElementById("close-modal");
const replyForm = document.getElementById("reply-form");
const replyInput = document.getElementById("reply-input");
const saveStatus = document.getElementById("save-status");
const sendBtn = document.getElementById("send-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const countdownBox = document.getElementById("countdown-box");
const secretTrigger = document.getElementById("secret-trigger");
const previewBadge = document.getElementById("preview-badge");
const toast = document.getElementById("toast");

// Verificar si un día está desbloqueado según la fecha real de diciembre
function isDayUnlocked(dayNumber) {
    if (previewMode) return true;
    const now = new Date();
    const month = now.getMonth(); // Diciembre es 11
    const date = now.getDate();

    if (month === 11) {
        return dayNumber <= date;
    }
    if (month === 0) return true;
    return false;
}

// Renderizar las 24 puertas
function renderCalendar() {
    grid.innerHTML = "";
    adventDays.forEach((item) => {
        const unlocked = isDayUnlocked(item.day);
        const isOpened = openedDays.includes(item.day);
        const hasReplied = Boolean(savedReplies[item.day]);

        const door = document.createElement("div");
        door.className = `day-door ${unlocked ? "" : "locked"} ${isOpened ? "opened" : ""} ${item.day === 24 ? "day-24" : ""}`;

        door.innerHTML = `
            <div class="door-top">
                <span>${item.photo ? "📸" : "💌"}</span>
                <span>${unlocked ? (isOpened ? "✨" : "Abrir") : "🔒"}</span>
            </div>
            <div class="door-number">${item.day}</div>
            <div class="door-label">
                ${unlocked ? item.category : `Disponible el ${item.day} dic`}
                ${hasReplied ? `<div class="replied-dot">✓ Respondido</div>` : ""}
            </div>
        `;

        door.addEventListener("click", () => {
            if (!unlocked) {
                showToast(`🔒 Paciencia Mery, este recuerdo se abre el ${item.day} de diciembre.`);
                return;
            }
            openDayModal(item);
        });

        grid.appendChild(door);
    });

    updateProgress();
}

function updateProgress() {
    const count = openedDays.length;
    progressText.textContent = `${count} / 24 días descubiertos`;
    progressFill.style.width = `${(count / 24) * 100}%`;
}

function openDayModal(item) {
    currentActiveDay = item;

    if (!openedDays.includes(item.day)) {
        openedDays.push(item.day);
        localStorage.setItem("maria_advent_opened", JSON.stringify(openedDays));
        renderCalendar();
    }

    document.getElementById("modal-day-badge").textContent = `DÍA ${item.day} DE DICIEMBRE`;
    document.getElementById("modal-category").textContent = item.category;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-message").textContent = item.message;

    const polaroidContainer = document.getElementById("polaroid-container");
    const modalPhoto = document.getElementById("modal-photo");
    const modalPhotoCaption = document.getElementById("modal-photo-caption");

    if (item.photo) {
        modalPhoto.src = item.photo;
        modalPhotoCaption.textContent = item.photoCaption || "";
        polaroidContainer.classList.remove("hidden");
    } else {
        polaroidContainer.classList.add("hidden");
    }

    const quoteBox = document.getElementById("modal-quote");
    if (item.quote) {
        quoteBox.textContent = item.quote;
        quoteBox.classList.remove("hidden");
    } else {
        quoteBox.classList.add("hidden");
    }

    document.getElementById("modal-question").textContent = item.question;
    replyInput.value = savedReplies[item.day] || "";
    saveStatus.textContent = savedReplies[item.day] ? "✓ Ya enviaste una respuesta este día (puedes actualizarla)" : "";

    modalOverlay.classList.add("active");
}

function closeModal() {
    modalOverlay.classList.remove("active");
    currentActiveDay = null;
}

closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Enviar respuesta a Formspree (al correo de Emily)
replyForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentActiveDay) return;

    const text = replyInput.value.trim();
    if (!text) return;

    sendBtn.disabled = true;
    sendBtn.textContent = "Enviando a Emily... ✨";

    savedReplies[currentActiveDay.day] = text;
    localStorage.setItem("maria_advent_replies", JSON.stringify(savedReplies));
    renderCalendar();

    try {
        if (!FORMSPREE_ENDPOINT.includes("TU_CODIGO_AQUI")) {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    _subject: `💌 Respuesta de María (Día ${currentActiveDay.day}: ${currentActiveDay.title})`,
                    dia: `Día ${currentActiveDay.day} - ${currentActiveDay.title}`,
                    pregunta: currentActiveDay.question,
                    respuesta_de_maria: text,
                    fecha_envio: new Date().toLocaleString()
                })
            });

            if (response.ok) {
                saveStatus.textContent = "✓ ¡Enviado al correo de Emily!";
                showToast("💌 ¡Tu respuesta le llegó a tu hermana Emily!");
            } else {
                saveStatus.textContent = "✓ Guardado aquí (revisa conexión para correo)";
                showToast("Guardado en el calendario ❤️");
            }
        } else {
            saveStatus.textContent = "✓ Guardado en modo local (falta configurar Formspree)";
            showToast("Respuesta guardada ❤️");
        }
    } catch (error) {
        saveStatus.textContent = "✓ Guardado localmente";
        showToast("Respuesta guardada en tu dispositivo ❤️");
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Enviar respuesta a Emily 💌";
    }
});

// Cuenta regresiva
function updateCountdown() {
    const now = new Date();
    const month = now.getMonth();
    const date = now.getDate();

    if (month === 11 && date >= 24) {
        countdownBox.textContent = "🎄 ¡Feliz Navidad, MeryFusi!";
        return;
    }

    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diff = tomorrow - now;

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownBox.textContent = `⏳ Próxima sorpresa en: ${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
}

// Modo Vista Previa Secreto (5 clics en la estrella superior)
secretTrigger.addEventListener("click", () => {
    secretClicks++;
    if (secretClicks >= 5) {
        previewMode = !previewMode;
        secretClicks = 0;
        previewBadge.classList.toggle("hidden", !previewMode);
        renderCalendar();
        showToast(previewMode ? "🔓 Modo Vista Previa activado" : "🔒 Modo fechas reales activado");
    }
});

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
}

// --- EFECTO CANVAS: NIEVE Y DESTELLOS DORADOS ---
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function initParticles() {
    particles = [];
    const count = Math.min(90, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2.5 + 0.8,
            speedY: Math.random() * 0.8 + 0.3,
            speedX: (Math.random() - 0.5) * 0.4,
            isGold: Math.random() > 0.75,
            alpha: Math.random() * 0.6 + 0.3
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
            ? `rgba(236, 196, 107, ${p.alpha})`
            : `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();

        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y > canvas.height) {
            p.y = -5;
            p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animateParticles);
}

// Inicialización
initParticles();
animateParticles();
renderCalendar();
updateCountdown();
setInterval(updateCountdown, 1000);