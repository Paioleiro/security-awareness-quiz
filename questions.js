// Quiz questions in each supported language.
// To add a language, copy one block, translate the strings, and add a
// language button in index.html. The "answer" field is the index of the
// correct option in the "options" array.

const QUESTIONS = {
  en: [
    {
      question: "You receive an email saying your bank account will be locked today unless you click a link and confirm your password. What is the safest action?",
      options: [
        "Click the link quickly before the account is locked",
        "Reply to the email asking if it is real",
        "Do not click; contact the bank through its official app or the number on your card",
        "Forward the email to your friends to warn them"
      ],
      answer: 2,
      explanation: "Urgency is a classic phishing trick. Banks do not ask for your password by email. Always reach them through official channels you find yourself."
    },
    {
      question: "Which of these passwords is the strongest?",
      options: [
        "Password123!",
        "Your date of birth",
        "correct-horse-battery-staple-42",
        "The name of your pet"
      ],
      answer: 2,
      explanation: "Long passphrases made of several unrelated words are much harder to crack than short, predictable passwords."
    },
    {
      question: "What does multi-factor authentication (MFA) protect you from?",
      options: [
        "Slow internet connections",
        "Someone logging in with only your stolen password",
        "Viruses on your computer",
        "Forgetting your password"
      ],
      answer: 1,
      explanation: "Even if your password is stolen, an attacker still needs the second factor, such as a code from your phone, to get in."
    },
    {
      question: "A link in a message shows the text 'yourbank.com' but actually points to 'yourbank-secure-login.example.com'. What should you do?",
      options: [
        "Click it, because the text looks right",
        "Hover or long-press to check the real address, and do not click if it does not match",
        "Click it but do not type anything",
        "Open it in a private window"
      ],
      answer: 1,
      explanation: "Link text can say anything. What matters is the real destination address. If it does not match the official site, do not click."
    },
    {
      question: "You find a USB stick in a parking lot labeled 'Salaries 2026'. What is the safest action?",
      options: [
        "Plug it in to see whose it is",
        "Plug it in on an old computer",
        "Do not plug it in; hand it to your IT or security team",
        "Format it and keep it"
      ],
      answer: 2,
      explanation: "Attackers drop infected USB sticks hoping curiosity wins. Never plug in unknown devices."
    },
    {
      question: "Someone calls claiming to be from IT support and asks for the verification code that was just sent to your phone. What do you do?",
      options: [
        "Give the code, they are from IT",
        "Give only half of the code",
        "Refuse; real support teams never ask for your verification code",
        "Ask them to call back later"
      ],
      answer: 2,
      explanation: "Verification codes are for you alone. Anyone asking for one is trying to break into your account, no matter who they claim to be."
    },
    {
      question: "Which habit best protects your accounts if one website is hacked?",
      options: [
        "Using the same strong password everywhere",
        "Using a unique password for every account, stored in a password manager",
        "Changing your password every week",
        "Writing passwords on a note near your computer"
      ],
      answer: 1,
      explanation: "If every account has a unique password, one breach cannot unlock the rest. A password manager makes this practical."
    },
    {
      question: "You are on public Wi-Fi at a cafe and need to check your bank account. What is safest?",
      options: [
        "Use the cafe Wi-Fi, it has a password on the wall",
        "Wait for a trusted network, or use your mobile data instead",
        "Use the cafe Wi-Fi but type quickly",
        "Ask the cafe staff if the Wi-Fi is safe"
      ],
      answer: 1,
      explanation: "Public Wi-Fi can be monitored or faked. For banking and other sensitive accounts, use mobile data or a trusted network."
    },
    {
      question: "An email from your 'manager' urgently asks you to buy gift cards and send the codes, and to keep it secret. What is this most likely to be?",
      options: [
        "A normal management request",
        "A test of your loyalty",
        "A social engineering scam impersonating your manager",
        "A team-building exercise"
      ],
      answer: 2,
      explanation: "Urgency, secrecy, and gift cards are hallmarks of impersonation scams. Verify through a separate channel before acting."
    },
    {
      question: "Why should you install software updates promptly?",
      options: [
        "They make the device look newer",
        "They often fix security holes that attackers already know how to exploit",
        "They are only about new features",
        "Updates are optional if your antivirus is on"
      ],
      answer: 1,
      explanation: "Many attacks exploit known, already-fixed vulnerabilities. Updating quickly closes those doors."
    }
  ],
  pt: [
    {
      question: "Você recebe um e-mail dizendo que sua conta bancária será bloqueada hoje se você não clicar em um link e confirmar sua senha. Qual é a atitude mais segura?",
      options: [
        "Clicar no link rapidamente antes que a conta seja bloqueada",
        "Responder ao e-mail perguntando se é verdadeiro",
        "Não clicar; contatar o banco pelo aplicativo oficial ou pelo número no seu cartão",
        "Encaminhar o e-mail aos amigos para avisá-los"
      ],
      answer: 2,
      explanation: "Urgência é um truque clássico de phishing. Bancos não pedem sua senha por e-mail. Sempre os contate por canais oficiais que você mesmo encontrou."
    },
    {
      question: "Qual destas senhas é a mais forte?",
      options: [
        "Senha123!",
        "Sua data de nascimento",
        "cavalo-correto-bateria-grampo-42",
        "O nome do seu animal de estimação"
      ],
      answer: 2,
      explanation: "Frases-senha longas, formadas por várias palavras sem relação, são muito mais difíceis de quebrar do que senhas curtas e previsíveis."
    },
    {
      question: "Contra o que a autenticação multifator (MFA) protege você?",
      options: [
        "Conexões lentas de internet",
        "Alguém entrar apenas com sua senha roubada",
        "Vírus no seu computador",
        "Esquecer sua senha"
      ],
      answer: 1,
      explanation: "Mesmo que sua senha seja roubada, o atacante ainda precisa do segundo fator, como um código do seu celular, para entrar."
    },
    {
      question: "Um link em uma mensagem mostra o texto 'seubanco.com', mas na verdade aponta para 'seubanco-login-seguro.exemplo.com'. O que você deve fazer?",
      options: [
        "Clicar, porque o texto parece correto",
        "Passar o mouse ou pressionar para ver o endereço real, e não clicar se não conferir",
        "Clicar, mas não digitar nada",
        "Abrir em uma janela privativa"
      ],
      answer: 1,
      explanation: "O texto do link pode dizer qualquer coisa. O que importa é o endereço real de destino. Se não for o site oficial, não clique."
    },
    {
      question: "Você encontra um pen drive no estacionamento com o rótulo 'Salários 2026'. Qual é a atitude mais segura?",
      options: [
        "Conectar para ver de quem é",
        "Conectar em um computador antigo",
        "Não conectar; entregar à equipe de TI ou de segurança",
        "Formatar e ficar com ele"
      ],
      answer: 2,
      explanation: "Atacantes deixam pen drives infectados torcendo para a curiosidade vencer. Nunca conecte dispositivos desconhecidos."
    },
    {
      question: "Alguém liga dizendo ser do suporte de TI e pede o código de verificação que acabou de chegar no seu celular. O que você faz?",
      options: [
        "Passo o código, é do suporte",
        "Passo só metade do código",
        "Recuso; suporte de verdade nunca pede seu código de verificação",
        "Peço para ligarem depois"
      ],
      answer: 2,
      explanation: "Códigos de verificação são só para você. Quem pede um está tentando invadir sua conta, não importa quem diga ser."
    },
    {
      question: "Qual hábito melhor protege suas contas se um site for invadido?",
      options: [
        "Usar a mesma senha forte em tudo",
        "Usar uma senha única para cada conta, guardada em um gerenciador de senhas",
        "Trocar a senha toda semana",
        "Anotar as senhas em um papel perto do computador"
      ],
      answer: 1,
      explanation: "Se cada conta tem uma senha única, um vazamento não desbloqueia as demais. Um gerenciador de senhas torna isso prático."
    },
    {
      question: "Você está no Wi-Fi público de um café e precisa acessar sua conta bancária. O que é mais seguro?",
      options: [
        "Usar o Wi-Fi do café, a senha está na parede",
        "Esperar uma rede confiável ou usar os dados móveis",
        "Usar o Wi-Fi do café, mas digitar rápido",
        "Perguntar aos funcionários se o Wi-Fi é seguro"
      ],
      answer: 1,
      explanation: "Wi-Fi público pode ser monitorado ou falsificado. Para banco e contas sensíveis, use dados móveis ou uma rede confiável."
    },
    {
      question: "Um e-mail do seu 'chefe' pede com urgência que você compre cartões-presente e envie os códigos, mantendo segredo. O que isso provavelmente é?",
      options: [
        "Um pedido normal da chefia",
        "Um teste de lealdade",
        "Um golpe de engenharia social se passando pelo seu chefe",
        "Uma atividade de integração da equipe"
      ],
      answer: 2,
      explanation: "Urgência, segredo e cartões-presente são marcas de golpes de personificação. Confirme por outro canal antes de agir."
    },
    {
      question: "Por que você deve instalar atualizações de software rapidamente?",
      options: [
        "Elas deixam o aparelho com aparência nova",
        "Elas frequentemente corrigem falhas de segurança que atacantes já sabem explorar",
        "Elas são apenas sobre novos recursos",
        "Atualizações são opcionais se o antivírus estiver ligado"
      ],
      answer: 1,
      explanation: "Muitos ataques exploram vulnerabilidades conhecidas e já corrigidas. Atualizar rápido fecha essas portas."
    }
  ],
  fr: [
    {
      question: "Vous recevez un e-mail disant que votre compte bancaire sera bloqué aujourd'hui si vous ne cliquez pas sur un lien pour confirmer votre mot de passe. Quelle est l'action la plus sûre ?",
      options: [
        "Cliquer vite sur le lien avant le blocage du compte",
        "Répondre à l'e-mail pour demander si c'est vrai",
        "Ne pas cliquer ; contacter la banque via son application officielle ou le numéro au dos de votre carte",
        "Transférer l'e-mail à vos amis pour les prévenir"
      ],
      answer: 2,
      explanation: "L'urgence est un piège classique du phishing. Les banques ne demandent jamais votre mot de passe par e-mail. Contactez-les toujours par les canaux officiels que vous trouvez vous-même."
    },
    {
      question: "Lequel de ces mots de passe est le plus fort ?",
      options: [
        "Motdepasse123!",
        "Votre date de naissance",
        "cheval-correct-batterie-agrafe-42",
        "Le nom de votre animal de compagnie"
      ],
      answer: 2,
      explanation: "Les phrases de passe longues, composées de plusieurs mots sans rapport, sont bien plus difficiles à casser que les mots de passe courts et prévisibles."
    },
    {
      question: "Contre quoi l'authentification multifacteur (MFA) vous protège-t-elle ?",
      options: [
        "Les connexions internet lentes",
        "Quelqu'un qui se connecte avec seulement votre mot de passe volé",
        "Les virus sur votre ordinateur",
        "L'oubli de votre mot de passe"
      ],
      answer: 1,
      explanation: "Même si votre mot de passe est volé, l'attaquant a encore besoin du deuxième facteur, comme un code sur votre téléphone, pour entrer."
    },
    {
      question: "Un lien dans un message affiche le texte « votrebanque.com » mais pointe en réalité vers « votrebanque-connexion-securisee.exemple.com ». Que devez-vous faire ?",
      options: [
        "Cliquer, car le texte semble correct",
        "Survoler ou appuyer longuement pour vérifier la vraie adresse, et ne pas cliquer si elle ne correspond pas",
        "Cliquer sans rien taper",
        "L'ouvrir dans une fenêtre privée"
      ],
      answer: 1,
      explanation: "Le texte d'un lien peut dire n'importe quoi. Ce qui compte, c'est l'adresse réelle de destination. Si ce n'est pas le site officiel, ne cliquez pas."
    },
    {
      question: "Vous trouvez une clé USB dans un parking, étiquetée « Salaires 2026 ». Quelle est l'action la plus sûre ?",
      options: [
        "La brancher pour voir à qui elle appartient",
        "La brancher sur un vieil ordinateur",
        "Ne pas la brancher ; la remettre à votre équipe informatique ou de sécurité",
        "La formater et la garder"
      ],
      answer: 2,
      explanation: "Les attaquants laissent des clés USB infectées en espérant que la curiosité l'emporte. Ne branchez jamais un appareil inconnu."
    },
    {
      question: "Quelqu'un appelle en se présentant comme le support informatique et demande le code de vérification qui vient d'arriver sur votre téléphone. Que faites-vous ?",
      options: [
        "Je donne le code, c'est le support",
        "Je donne seulement la moitié du code",
        "Je refuse ; un vrai support ne demande jamais votre code de vérification",
        "Je demande de rappeler plus tard"
      ],
      answer: 2,
      explanation: "Les codes de vérification sont pour vous seul. Quiconque en demande un essaie de pirater votre compte, peu importe qui il prétend être."
    },
    {
      question: "Quelle habitude protège le mieux vos comptes si un site est piraté ?",
      options: [
        "Utiliser le même mot de passe fort partout",
        "Utiliser un mot de passe unique pour chaque compte, conservé dans un gestionnaire de mots de passe",
        "Changer de mot de passe chaque semaine",
        "Noter les mots de passe sur un papier près de l'ordinateur"
      ],
      answer: 1,
      explanation: "Si chaque compte a un mot de passe unique, une fuite ne déverrouille pas les autres. Un gestionnaire de mots de passe rend cela pratique."
    },
    {
      question: "Vous êtes sur le Wi-Fi public d'un café et devez consulter votre compte bancaire. Qu'est-ce qui est le plus sûr ?",
      options: [
        "Utiliser le Wi-Fi du café, le mot de passe est au mur",
        "Attendre un réseau de confiance, ou utiliser vos données mobiles",
        "Utiliser le Wi-Fi du café mais taper vite",
        "Demander au personnel si le Wi-Fi est sûr"
      ],
      answer: 1,
      explanation: "Le Wi-Fi public peut être surveillé ou imité. Pour la banque et les comptes sensibles, utilisez les données mobiles ou un réseau de confiance."
    },
    {
      question: "Un e-mail de votre « manager » vous demande d'urgence d'acheter des cartes cadeaux et d'envoyer les codes, en gardant le secret. De quoi s'agit-il le plus probablement ?",
      options: [
        "Une demande normale de la direction",
        "Un test de loyauté",
        "Une arnaque d'ingénierie sociale se faisant passer pour votre manager",
        "Un exercice de cohésion d'équipe"
      ],
      answer: 2,
      explanation: "Urgence, secret et cartes cadeaux sont les marques des arnaques par usurpation d'identité. Vérifiez par un autre canal avant d'agir."
    },
    {
      question: "Pourquoi installer rapidement les mises à jour logicielles ?",
      options: [
        "Elles donnent un aspect plus neuf à l'appareil",
        "Elles corrigent souvent des failles de sécurité que les attaquants savent déjà exploiter",
        "Elles ne concernent que les nouvelles fonctionnalités",
        "Elles sont optionnelles si l'antivirus est activé"
      ],
      answer: 1,
      explanation: "De nombreuses attaques exploitent des vulnérabilités connues et déjà corrigées. Mettre à jour rapidement ferme ces portes."
    }
  ],
  es: [
    {
      question: "Recibes un correo que dice que tu cuenta bancaria será bloqueada hoy si no haces clic en un enlace y confirmas tu contraseña. ¿Cuál es la acción más segura?",
      options: [
        "Hacer clic rápido en el enlace antes de que bloqueen la cuenta",
        "Responder al correo preguntando si es verdad",
        "No hacer clic; contactar al banco por su aplicación oficial o el número de tu tarjeta",
        "Reenviar el correo a tus amigos para avisarles"
      ],
      answer: 2,
      explanation: "La urgencia es un truco clásico del phishing. Los bancos no piden tu contraseña por correo. Contáctalos siempre por canales oficiales que encuentres tú mismo."
    },
    {
      question: "¿Cuál de estas contraseñas es la más fuerte?",
      options: [
        "Contrasena123!",
        "Tu fecha de nacimiento",
        "caballo-correcto-bateria-grapa-42",
        "El nombre de tu mascota"
      ],
      answer: 2,
      explanation: "Las frases de contraseña largas, formadas por varias palabras sin relación, son mucho más difíciles de descifrar que las contraseñas cortas y predecibles."
    },
    {
      question: "¿Contra qué te protege la autenticación multifactor (MFA)?",
      options: [
        "Conexiones lentas de internet",
        "Que alguien entre solo con tu contraseña robada",
        "Virus en tu computadora",
        "Olvidar tu contraseña"
      ],
      answer: 1,
      explanation: "Aunque roben tu contraseña, el atacante aún necesita el segundo factor, como un código de tu teléfono, para entrar."
    },
    {
      question: "Un enlace en un mensaje muestra el texto «tubanco.com», pero en realidad apunta a «tubanco-inicio-seguro.ejemplo.com». ¿Qué debes hacer?",
      options: [
        "Hacer clic, porque el texto se ve correcto",
        "Pasar el cursor o mantener presionado para ver la dirección real, y no hacer clic si no coincide",
        "Hacer clic pero no escribir nada",
        "Abrirlo en una ventana privada"
      ],
      answer: 1,
      explanation: "El texto de un enlace puede decir cualquier cosa. Lo que importa es la dirección real de destino. Si no es el sitio oficial, no hagas clic."
    },
    {
      question: "Encuentras una memoria USB en un estacionamiento con la etiqueta «Salarios 2026». ¿Cuál es la acción más segura?",
      options: [
        "Conectarla para ver de quién es",
        "Conectarla en una computadora vieja",
        "No conectarla; entregarla a tu equipo de TI o de seguridad",
        "Formatearla y quedártela"
      ],
      answer: 2,
      explanation: "Los atacantes dejan memorias USB infectadas esperando que la curiosidad gane. Nunca conectes dispositivos desconocidos."
    },
    {
      question: "Alguien llama diciendo ser de soporte de TI y pide el código de verificación que acaba de llegar a tu teléfono. ¿Qué haces?",
      options: [
        "Doy el código, es de soporte",
        "Doy solo la mitad del código",
        "Me niego; el soporte real nunca pide tu código de verificación",
        "Pido que llamen más tarde"
      ],
      answer: 2,
      explanation: "Los códigos de verificación son solo para ti. Quien pide uno está intentando entrar en tu cuenta, sin importar quién diga ser."
    },
    {
      question: "¿Qué hábito protege mejor tus cuentas si un sitio es hackeado?",
      options: [
        "Usar la misma contraseña fuerte en todo",
        "Usar una contraseña única para cada cuenta, guardada en un gestor de contraseñas",
        "Cambiar la contraseña cada semana",
        "Anotar las contraseñas en un papel cerca de la computadora"
      ],
      answer: 1,
      explanation: "Si cada cuenta tiene una contraseña única, una filtración no desbloquea las demás. Un gestor de contraseñas lo hace práctico."
    },
    {
      question: "Estás en el Wi-Fi público de un café y necesitas revisar tu cuenta bancaria. ¿Qué es más seguro?",
      options: [
        "Usar el Wi-Fi del café, la contraseña está en la pared",
        "Esperar una red confiable o usar tus datos móviles",
        "Usar el Wi-Fi del café pero escribir rápido",
        "Preguntar al personal si el Wi-Fi es seguro"
      ],
      answer: 1,
      explanation: "El Wi-Fi público puede ser monitoreado o falsificado. Para el banco y cuentas sensibles, usa datos móviles o una red confiable."
    },
    {
      question: "Un correo de tu «jefe» te pide con urgencia comprar tarjetas de regalo y enviar los códigos, manteniéndolo en secreto. ¿Qué es esto probablemente?",
      options: [
        "Una petición normal de la jefatura",
        "Una prueba de lealtad",
        "Una estafa de ingeniería social haciéndose pasar por tu jefe",
        "Una actividad de integración del equipo"
      ],
      answer: 2,
      explanation: "Urgencia, secreto y tarjetas de regalo son marcas de estafas de suplantación. Verifica por otro canal antes de actuar."
    },
    {
      question: "¿Por qué debes instalar rápidamente las actualizaciones de software?",
      options: [
        "Hacen que el dispositivo se vea más nuevo",
        "A menudo corrigen fallos de seguridad que los atacantes ya saben explotar",
        "Solo tratan de funciones nuevas",
        "Son opcionales si el antivirus está activado"
      ],
      answer: 1,
      explanation: "Muchos ataques explotan vulnerabilidades conocidas y ya corregidas. Actualizar rápido cierra esas puertas."
    }
  ]
};
