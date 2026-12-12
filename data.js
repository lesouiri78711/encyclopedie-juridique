const CASES = {
  1: {
    fr: {
      title: "Cas pratique — Le pot de fleurs qui tombe",
      lead: "Regardez la vidéo, puis répondez aux trois questions.",
      video: "cas-1.mp4",
      facts: "Un locataire du deuxième étage pose un pot de fleurs lourd sur le rebord du balcon. Par une nuit de tempête, le pot tombe sur une voiture en stationnement et la vitre se brise ; un éclat blesse l'épaule d'une passante. Le bail contient une clause : le locataire n'est pas responsable des dommages causés aux tiers.",
      quiz: [
        { q: "Quels sont les quatre éléments exigés par l'article 77 ?", o: ["Fait, illicéité, dommage, lien de causalité", "Fait, intention, dommage, assurance", "Faute, préjudice, contrat, mise en demeure", "Fait, victime, juge, expert"], a: 0, e: "Fait d'une personne discernante, fait illicite, dommage matériel ou moral, lien de causalité direct." },
        { q: "La clause du bail peut-elle écarter la responsabilité du locataire ?", o: ["Oui, elle est valable entre les parties", "Non, toute clause contraire à l'article 77 est sans effet", "Oui, si elle est écrite et signée", "Seulement si le bailleur l'accepte"], a: 1, e: "L'article 77 in fine déclare sans effet toute clause contraire." }
      ],
      open: { q: "Rédigez la qualification : qui répond du pot, et sur quel fondement ?", a: "Le locataire qui a posé le pot et le contrôle en est le gardien au sens de l'article 88 : la garde est une autorité de fait faite d'usage, de direction et de contrôle, et elle ne coïncide pas forcément avec la propriété. Sa responsabilité est engagée sur le fondement des articles 77 et 78 : fait, illicéité, dommage et lien de causalité sont réunis, et la clause du bail est sans effet à l'égard de la victime." }
    },
    ar: {
      title: "حالة عملية — الأصيص الذي سقط",
      lead: "شاهد الفيديو، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-1.mp4",
      facts: "مكترٍ في الطابق الثاني وضع أصيصاً ثقيلاً على حافة الشرفة. في ليلة عاصفة سقط الأصيص على سيارة متوقفة فتحطم زجاجها، وجرح شظيٌّ كتف امرأة كانت تمرّ. وفي عقد الكراء بندٌ ينص على أن المكتري غير مسؤول عن الأضرار اللاحقة بالغير.",
      quiz: [
        { q: "ما العناصر الأربعة التي يشترطها الفصل 77 ؟", o: ["فعل، عدم مشروعية، ضرر، علاقة سببية", "فعل، قصد، ضرر، تأمين", "خطأ، تعويض، عقد، إنذار", "فعل، ضحية، قاض، خبير"], a: 0, e: "فعل صادر عن شخص مميز، وغير مشروع، وضرر مادي أو معنوي، وعلاقة سببية مباشرة." },
        { q: "هل يمكن لبند الكراء أن يعفي المكتري من المسؤولية ؟", o: ["نعم، صحيح بين الطرفين", "لا، كل بند يخالف الفصل 77 عديم الأثر", "نعم، إذا كان مكتوباً وموقّعاً", "فقط إذا قبله المالك"], a: 1, e: "الفصل 77 في فقرته الأخيرة يقرر أن كل بند مخالف عديم الأثر." }
      ],
      open: { q: "حرّر التأهيل: من يسأل عن الأصيص، وعلى أي أساس ؟", a: "المكتري الذي وضع الأصيص ويسيطر عليه هو الحارس بمفهوم الفصل 88: الحراسة سلطة فعلية قوامها الاستعمال والتوجيه والرقابة، ولا تتطابق بالضرورة مع الملكية. ومسؤوليته قائمة على أساس الفصلين 77 و78: الفعل وعدم المشروعية والضرر والعلاقة السببية متوفرة، والبند التعاقدي عديم الأثر في مواجهة الضحية." }
    }
  },
  2: {
    fr: {
      title: "Cas pratique — La riposte du gardien",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-2.mp4",
      facts: "Un gardien de nuit surprend un homme en train de forcer la porte d'un magasin. Il le maîtrise au sol, puis lui porte deux coups alors que l'homme ne menace plus personne et cherche à fuir. Le parquet est saisi.",
      quiz: [
        { q: "Quels sont les trois éléments de l'infraction ?", o: ["Légal, matériel, moral", "Légal, intentionnel, contractuel", "Matériel, financier, moral", "Légal, matériel, administratif"], a: 0, e: "Aucune infraction sans texte, sans acte matériel et sans élément moral." },
        { q: "Le complice qui aide sans accomplir les actes est-il punissable ?", o: ["Non, seul l'auteur répond", "Oui, la complicité est punissable", "Seulement s'il est fonctionnaire", "Seulement si l'auteur est arrêté"], a: 1, e: "Le complice aide, facilite ou incite : il répond comme auteur." }
      ],
      open: { q: "Qualifiez les faits et discutez la cause de justification invoquée.", a: "Les trois éléments sont réunis pour l'introduction dans le local : un texte réprime l'atteinte aux biens, l'acte matériel est constaté, l'élément moral résulte du forçage volontaire de la porte. Pour les coups, la légitime défense est une cause de justification : elle suppose une riposte nécessaire et proportionnée, au moment de l'agression. Les deux coups portés alors que l'homme ne menaçait plus et cherchait à fuir sortent de cette justification et peuvent engager la responsabilité du gardien, sans préjudice de la légitime défense pour la maîtrise initiale." }
    },
    ar: {
      title: "حالة عملية — ردّ فعل الحارس",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-2.mp4",
      facts: "فاجأ حارس ليلي رجلاً يحاول كسر باب متجر. أوقعه أرضاً، ثم سدّد إليه ضربتين بعد أن توقف عن تهديد أي شخص وحاول الفرار. وأُبلغت النيابة العامة.",
      quiz: [
        { q: "ما العناصر الثلاثة للجريمة ؟", o: ["شرعي، مادي، معنوي", "شرعي، قصدي، تعاقدي", "مادي، مالي، معنوي", "شرعي، مادي، إداري"], a: 0, e: "لا جريمة بلا نص، ولا بلا فعل مادي، ولا بلا عنصر معنوي." },
        { q: "هل يُعاقب المساهم الذي يساعد دون أن ينفذ الأفعال ؟", o: ["لا، الفاعل وحده مسؤول", "نعم، المساهمة يعاقب عليها", "فقط إذا كان موظفاً", "فقط إذا ألقي القبض على الفاعل"], a: 1, e: "المساهم يساعد أو يسهّل أو يحرض، ويُسأل كفاعل." }
      ],
      open: { q: "أعط التأهيل القانوني للوقائع، وناقش سبب التبرير المتمسك به.", a: "تتوفر العناصر الثلاثة في محاولة دخول المحل: نص يعاقب على المساس بالأموال، وفعل مادي ثابت، وعنصر معنوي يتمثل في كسر الباب عمداً. أما الضرب، فالدفاع الشرعي سبب تبرير، ويقتضي رداً ضرورياً ومتناسباً في وقت الاعتداء. والضربتان بعد انتهاء التهديد ومحاولة الفرار تخرجان عن نطاق الدفاع الشرعي، وقد ترتبان مسؤولية الحارس، دون مساس بالدفاع الشرعي في الإيقاف الأول." }
    }
  },
  3: {
    fr: {
      title: "Cas pratique — L'enveloppe du caissier",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-3.mp4",
      facts: "Un client remet au caissier une enveloppe contenant de l'argent pour la déposer en caisse. Le caissier la glisse dans sa poche et disparaît. Dans un autre dossier, un passant arrache un sac à une femme et s'enfuit.",
      quiz: [
        { q: "Lequel des deux faits constitue un vol ?", o: ["L'enveloppe du caissier", "L'arrachage du sac", "Les deux", "Aucun des deux"], a: 1, e: "Le vol suppose une soustraction ; l'enveloppe suppose une remise préalable." },
        { q: "L'abus de confiance suppose :", o: ["Une remise préalable et volontaire", "Une effraction", "Un attroupement", "Une menace physique"], a: 0, e: "La remise volontaire distingue l'abus de confiance du vol." }
      ],
      open: { q: "Qualifiez chacun des deux faits et justifiez la distinction.", a: "Pour l'arrachage du sac, les éléments du vol sont réunis : soustraction frauduleuse de la chose d'autrui, sans remise préalable. Pour l'enveloppe, le client l'a remise volontairement au caissier : le fait est un abus de confiance, caractérisé par le détournement d'une chose remise à titre précaire. La distinction tient à la remise : absence de remise pour le vol, remise préalable pour l'abus de confiance." }
    },
    ar: {
      title: "حالة عملية — ظرف الصندوق",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-3.mp4",
      facts: "سلّم زبون إلى أمين الصندوق ظرفاً فيه مال ليودعه في الصندوق، فوضعه في جيبه واختفى. وفي ملف آخر، خطف عابر حقيبة من امرأة ولاذ بالفرار.",
      quiz: [
        { q: "أي الواقعتين تُعدّ سرقة ؟", o: ["ظرف أمين الصندوق", "خطف الحقيبة", "كلتاهما", "لا واحدة منهما"], a: 1, e: "السرقة تقتضي انتزاع الشيء؛ والظرف يقتضي تسليماً مسبقاً." },
        { q: "خيانة الأمانة تقتضي :", o: ["تسليماً مسبقاً واختيارياً", "كسر باب", "تجمعاً", "تهديداً بدنياً"], a: 0, e: "التسليم الاختياري هو ما يميز خيانة الأمانة عن السرقة." }
      ],
      open: { q: "أعط التأهيل لكل واقعة وبيّن أساس التمييز.", a: "في خطف الحقيبة تتوفر عناصر السرقة: انتزاع مال الغير بنية التملك دون تسليم مسبق. أما الظرف فقد سلّمه الزبون طوعاً إلى أمين الصندوق، فالفعل خيانة أمانة، تقوم على تبديد شيء سُلّم على سبيل الأمانة. والتمييز يقوم على التسليم: انعدامه في السرقة، ووجوده المسبق في خيانة الأمانة." }
    }
  },
  4: {
    fr: {
      title: "Cas pratique — La plainte et l'enquête",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-4.mp4",
      facts: "Une femme dépose plainte après des violences. Les enquêteurs, sous la direction du parquet, constatent les lésions et recueillent les témoignages. La victime veut aussi obtenir réparation de son préjudice.",
      quiz: [
        { q: "Qui met en mouvement l'action publique ?", o: ["La victime seule", "Le ministère public", "La police judiciaire", "Le juge d'instruction seul"], a: 1, e: "L'action publique est mise en mouvement par le ministère public ; la victime peut se constituer partie civile." },
        { q: "La loi 03.23, qui modifie la loi 22.01, est en vigueur depuis :", o: ["Le 8 décembre 2025", "Le 3 février 2004", "Le 1er janvier 2026", "Le 8 septembre 2024"], a: 0, e: "Publiée au Bulletin officiel le 8 septembre 2025, en vigueur le 8 décembre 2025." }
      ],
      open: { q: "Décrivez le rôle de chaque acteur et la voie ouverte à la victime.", a: "La police judiciaire agit sous la direction du parquet : elle constate les infractions et rassemble les preuves, sans se substituer au ministère public. Celui-ci apprécie la suite à donner et met en mouvement l'action publique. La victime, elle, peut se constituer partie civile pour demander réparation de son préjudice devant la juridiction saisie." }
    },
    ar: {
      title: "حالة عملية — الشكاية والبحث",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-4.mp4",
      facts: "تقدّمت امرأة بشكاية بعد تعرضها للعنف. وأثبت رجال البحث، تحت إشراف النيابة العامة، الإصابات وجمعوا الشهادات. وتريد الضحية أيضاً التعويض عن ضررها.",
      quiz: [
        { q: "من يحرّك الدعوى العمومية ؟", o: ["الضحية وحدها", "النيابة العامة", "الشرطة القضائية", "قاضي التحقيق وحده"], a: 1, e: "النيابة العامة تحرّك الدعوى العمومية، وللضحية أن تنتصب طرفاً مدنياً." },
        { q: "القانون 03.23 المغير للقانون 22.01 ساري من :", o: ["8 دجنبر 2025", "3 فبراير 2004", "1 يناير 2026", "8 شتنبر 2024"], a: 0, e: "نُشر في الجريدة الرسمية في 8 شتنبر 2025، وسارٍ من 8 دجنبر 2025." }
      ],
      open: { q: "بيّن دور كل متدخل والطريق المتاح للضحية.", a: "تعمل الشرطة القضائية تحت إشراف النيابة العامة: تثبت الجرائم وتجمع الأدلة دون أن تحل محل النيابة. والنيابة تقدّر المآل وتحرّك الدعوى العمومية. أما الضحية فيمكنها الانتصاب طرفاً مدنياً للمطالبة بالتعويض عن ضررها أمام الجهة القضائية المختصة." }
    }
  },
  5: {
    fr: {
      title: "Cas pratique — L'accident et l'assureur",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-5.mp4",
      facts: "Un conducteur assuré au tiers provoque un accident et blesse un piéton. En vérifiant le dossier, l'assureur découvre que l'assuré avait omis de déclarer une suspension de permis. Un second accident, la même semaine, est causé par un véhicule non assuré dont le conducteur a pris la fuite.",
      quiz: [
        { q: "La victime peut-elle agir directement contre l'assureur ?", o: ["Non, seulement contre le conducteur", "Oui, dans les limites du contrat", "Seulement après jugement définitif", "Seulement si elle est assurée"], a: 1, e: "L'action directe permet à la victime d'agir contre l'assureur, dans les limites du contrat." },
        { q: "Une déclaration inexacte du risque peut :", o: ["Réduire ou annuler la garantie", "Être sans effet", "Doubler la prime seulement", "Être corrigée d'office"], a: 0, e: "L'assuré doit déclarer sincèrement le risque." }
      ],
      open: { q: "Indiquez les recours des deux victimes.", a: "La première victime dispose d'une action directe contre l'assureur, dans les limites du contrat. La déclaration inexacte du risque oppose l'assureur à son assuré : elle peut réduire ou annuler la garantie, mais ne prive pas la victime de son action directe dans les limites prévues. Pour le second accident, l'auteur est inconnu et le véhicule non assuré : le fonds de garantie indemnise la victime." }
    },
    ar: {
      title: "حالة عملية — الحادثة والمؤمّن",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-5.mp4",
      facts: "تسبب سائق مؤمّن بتأمين المسؤولية المدنية في حادثة أُصيب فيها أحد المارة. وبمراجعة الملف، تبيّن للمؤمّن أن المؤمّن له لم يصرّح بتوقيف رخصة السياقة. وفي الأسبوع نفسه، وقعت حادثة أخرى بسيارة غير مؤمّنة فرّ سائقها.",
      quiz: [
        { q: "هل يمكن للضحية أن ترجع مباشرة على المؤمّن ؟", o: ["لا، على السائق فقط", "نعم، في حدود العقد", "فقط بعد حكم نهائي", "فقط إذا كانت مؤمّنة"], a: 1, e: "الدعوى المباشرة تتيح للضحية الرجوع على المؤمّن في حدود العقد." },
        { q: "التصريح غير الصحيح بالخطر قد :", o: ["يقلّص الضمان أو يبطله", "لا أثر له", "يضاعف القسط فقط", "يُصحح تلقائياً"], a: 0, e: "على المؤمّن له أن يصرّح بالخطر بصدق." }
      ],
      open: { q: "بيّن سبل رجوع الضحيتين.", a: "للضحية الأولى دعوى مباشرة ضد المؤمّن في حدود العقد. والتصريح غير الصحيح بالخطر مسألة بين المؤمّن والمؤمّن له: قد يقلّص الضمان أو يبطله، دون أن يسلب الضحية دعواها المباشرة في الحدود المقررة. أما الحادثة الثانية، فالفاعل مجهول والسيارة غير مؤمّنة، ومن ثمة يعوّض الصندوق الخاص بالضحايا." }
    }
  },
  6: {
    fr: {
      title: "Cas pratique — Le fonds cédé",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-6.mp4",
      facts: "Un commerçant cède son fonds : matériel, enseigne, bail et clientèle. Le repreneur poursuit l'activité sous la même enseigne. Six mois plus tard, des créanciers réclament des factures impayées et le repreneur cesse tout paiement.",
      quiz: [
        { q: "Qu'est-ce qui caractérise le commerçant ?", o: ["Des actes de commerce habituels, en son nom et pour son compte", "La possession d'un local", "L'inscription à la taxe professionnelle", "Un contrat de travail"], a: 0, e: "Le commerçant exerce des actes de commerce à titre habituel, en son nom et pour son compte." },
        { q: "Le fonds de commerce comprend :", o: ["Des éléments corporels et incorporels", "Uniquement le matériel", "Uniquement la clientèle", "Uniquement le bail"], a: 0, e: "Clientèle, enseigne, bail, matériel : le fonds mêle corporel et incorporel." }
      ],
      open: { q: "Qualifiez la situation et indiquez l'ordre des procédures applicables.", a: "Le repreneur est commerçant : il accomplit des actes de commerce à titre habituel, en son nom et pour son compte, et le fonds cédé comprend des éléments corporels et incorporels, dont la clientèle et l'enseigne. Devant la cessation des paiements, l'ordre est celui de la prévention d'abord, puis du redressement, et de la liquidation seulement si le redressement est impossible." }
    },
    ar: {
      title: "حالة عملية — المتجر المحال",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-6.mp4",
      facts: "أحال تاجر متجره: العتاد والاسم التجاري والكراء والزبناء. وواصل المحال إليه النشاط تحت الاسم نفسه. وبعد ستة أشهر، طالب دائنون بفواتير غير مؤداة، ثم توقف المحال إليه عن كل أداء.",
      quiz: [
        { q: "ما الذي يُميّز التاجر ؟", o: ["ممارسة أعمال تجارية على سبيل الاعتياد باسمه ولحسابه", "حيازة محل", "التسجيل في الضريبة المهنية", "عقد شغل"], a: 0, e: "التاجر يمارس أعمالاً تجارية على سبيل الاعتياد، باسمه ولحسابه." },
        { q: "المتجر التجاري يشمل :", o: ["عناصر مادية ومعنوية", "العتاد فقط", "الزبناء فقط", "الكراء فقط"], a: 0, e: "الزبناء والاسم التجاري والكراء والعتاد: المتجر مزيج من المادي والمعنوي." }
      ],
      open: { q: "أعط التأهيل القانوني وبيّن ترتيب المساطر المطبقة.", a: "المحال إليه تاجر: يمارس أعمالاً تجارية على سبيل الاعتياد باسمه ولحسابه، والمتجر المحال يشمل عناصر مادية ومعنوية، منها الزبناء والاسم التجاري. وأمام توقف الأداء، الترتيب هو الوقاية أولاً، ثم التسوية، ولا يُقضى بالتصفية إلا إذا تعذرت التسوية." }
    }
  },
  7: {
    fr: {
      title: "Cas pratique — La pension impayée",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-7.mp4",
      facts: "Après un divorce, la garde de deux enfants est confiée à la mère. Le père, qui vit à l'étranger, cesse de verser la pension alimentaire pendant huit mois, tout en refusant de communiquer ses revenus.",
      quiz: [
        { q: "Quel texte régit le Code de la famille ?", o: ["La loi 70.03, promulguée par dahir du 3 février 2004", "La loi 65.99", "La loi 17.99", "La loi 100.13"], a: 0, e: "Le Code de la famille est la loi 70.03, promulguée par dahir du 3 février 2004." },
        { q: "Quels sont les effets du divorce à l'égard des enfants ?", o: ["Filiation, garde, pension alimentaire, logement", "Uniquement la pension", "Uniquement la garde", "Aucun effet patrimonial"], a: 0, e: "Le divorce organise la filiation, la garde, la pension et le logement." }
      ],
      open: { q: "Quels sont les droits des enfants et sur quel fondement ?", a: "Le divorce ne fait pas disparaître les obligations des parents. La garde est confiée à la mère, mais la filiation subsiste et le père reste tenu de la pension alimentaire et des charges du logement. Le refus de payer huit mois durant, comme le refus de déclarer ses revenus, contrarie l'exécution de ces obligations et peut être porté devant la juridiction compétente." }
    },
    ar: {
      title: "حالة عملية — النفقة غير المؤداة",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-7.mp4",
      facts: "بعد الطلاق، أُسندت حضانة طفلين إلى الأم. وتوقف الأب المقيم بالخارج عن أداء النفقة ثمانية أشهر، مع رفضه التصريح بمداخيله.",
      quiz: [
        { q: "أي نص ينظم مدونة الأسرة ؟", o: ["القانون 70.03 الصادر بظهير 3 فبراير 2004", "القانون 65.99", "القانون 17.99", "القانون 100.13"], a: 0, e: "مدونة الأسرة هي القانون 70.03 الصادر بظهير 3 فبراير 2004." },
        { q: "ما آثار الطلاق بالنسبة للأطفال ؟", o: ["النسب، الحضانة، النفقة، السكن", "النفقة فقط", "الحضانة فقط", "لا أثر مالي"], a: 0, e: "الطلاق ينظم النسب والحضانة والنفقة والسكن." }
      ],
      open: { q: "ما حقوق الأطفال وعلى أي أساس ؟", a: "الطلاق لا يُنهي واجبات الأبوين. الحضانة أُسندت إلى الأم، لكن النسب قائم، والأب ملزم بالنفقة وبمصاريف السكن. والامتناع عن الأداء ثمانية أشهر، كالامتناع عن التصريح بالمداخيل، يعرقل تنفيذ هذه الواجبات ويمكن عرضه على الجهة القضائية المختصة." }
    }
  },
  8: {
    fr: {
      title: "Cas pratique — Le renvoi verbal",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-8.mp4",
      facts: "Un salarié de six ans d'ancienneté est renvoyé verbalement à la fin d'une dispute, sans lettre, sans délai et sans procédure. Son contrat n'avait jamais été écrit.",
      quiz: [
        { q: "Quel texte régit les relations de travail ?", o: ["La loi 65.99", "La loi 70.03", "La loi 17.99", "La loi 03.23"], a: 0, e: "Le Code du travail est la loi 65.99." },
        { q: "Un licenciement abusif ouvre droit à :", o: ["Une indemnité et des dommages et intérêts", "Un simple certificat de travail", "Rien, si le salaire est payé", "Une prime de départ facultative"], a: 0, e: "Le licenciement abusif ouvre droit à indemnité et dommages et intérêts." }
      ],
      open: { q: "Qualifiez la rupture et indiquez ce que le salarié peut demander.", a: "Le renvoi verbal, sans lettre ni procédure, ne repose sur aucun motif établi : la rupture est abusive. L'absence de contrat écrit ne prive pas le salarié de ses droits, l'ancienneté de six ans étant établie par les faits. Il peut demander l'indemnité de licenciement et des dommages et intérêts en réparation du préjudice subi." }
    },
    ar: {
      title: "حالة عملية — الطرد الشفهي",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-8.mp4",
      facts: "طُرد أجير بعد ست سنوات من الأقدمية شفهياً في نهاية خلاف، دون رسالة ولا أجل ولا مسطرة. ولم يكن عقد شغله مكتوباً قط.",
      quiz: [
        { q: "أي نص ينظم علاقات الشغل ؟", o: ["القانون 65.99", "القانون 70.03", "القانون 17.99", "القانون 03.23"], a: 0, e: "مدونة الشغل هي القانون 65.99." },
        { q: "الطرد التعسفي يفتح الحق في :", o: ["تعويض ودرجات الضرر", "شهادة عمل فقط", "لا شيء إذا أُدّي الأجر", "منحة اختيارية"], a: 0, e: "الطرد التعسفي يفتح الحق في التعويض ودرجات الضرر." }
      ],
      open: { q: "أعط التأهيل القانوني للانفصال وبيّن ما يمكن للأجير المطالبة به.", a: "الطرد الشفهي، دون رسالة ولا مسطرة، لا يقوم على سبب ثابت: الانفصال تعسفي. وغياب العقد المكتوب لا يسلب الأجير حقوقه، إذ تُثبت الأقدمية البالغة ست سنوات بالوقائع. وله أن يطالب بتعويض الطرد وبدرجات الضرر جبراً لما لحقه." }
    }
  },
  9: {
    fr: {
      title: "Cas pratique — Le justiciable sans ressources",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-9.mp4",
      facts: "Un litige civil est jugé en première instance. La partie qui perd veut interjeter appel. L'autre partie, sans ressources, demande l'aide juridictionnelle pour se défendre.",
      quiz: [
        { q: "Quel est l'ordre des juridictions ?", o: ["Tribunal de première instance, cour d'appel, Cour de cassation", "Cour d'appel, tribunal, cassation", "Cassation, appel, première instance", "Tribunal, cassation, appel"], a: 0, e: "Première instance, puis appel, puis cassation." },
        { q: "L'aide juridictionnelle est accordée :", o: ["Aux personnes dont les ressources sont insuffisantes", "À tous les justiciables", "Aux seules sociétés", "Aux fonctionnaires seulement"], a: 0, e: "Elle vise ceux dont les ressources sont insuffisantes." }
      ],
      open: { q: "Décrivez le parcours procédural et le rôle du Conseil supérieur du pouvoir judiciaire.", a: "Le jugement est rendu par le tribunal de première instance ; la partie perdante peut interjeter appel devant la cour d'appel, la Cour de cassation ne statuant qu'en droit. La partie sans ressources peut demander l'aide juridictionnelle. Le Conseil supérieur du pouvoir judiciaire, institué par la loi organique 100.13, veille à l'indépendance de la justice et au statut des magistrats, régi par la loi organique 106.13." }
    },
    ar: {
      title: "حالة عملية — المتقاضي بلا موارد",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-9.mp4",
      facts: "صدر حكم ابتدائي في نزاع مدني. وتريد الجهة المحكوم عليها استئنافه. أما الجهة الأخرى، وهي بلا موارد، فطلبت المساعدة القضائية للدفاع عن نفسها.",
      quiz: [
        { q: "ما ترتيب المحاكم ؟", o: ["المحكمة الابتدائية، محكمة الاستئناف، محكمة النقض", "الاستئناف، الابتدائي، النقض", "النقض، الاستئناف، الابتدائي", "الابتدائي، النقض، الاستئناف"], a: 0, e: "الابتدائي، ثم الاستئناف، ثم النقض." },
        { q: "تُمنح المساعدة القضائية :", o: ["لمن لا تكفي موارده", "لكل المتقاضين", "للشركات وحدها", "للموظفين فقط"], a: 0, e: "تُمنح لمن تكون موارده غير كافية." }
      ],
      open: { q: "بيّن المسار الإجرائي ودور المجلس الأعلى للسلطة القضائية.", a: "يصدر الحكم عن المحكمة الابتدائية، وللجهة المحكوم عليها الاستئناف أمام محكمة الاستئناف، ولا تنظر محكمة النقض إلا في القانون. ولمن لا تكفي موارده طلب المساعدة القضائية. والمجلس الأعلى للسلطة القضائية، المحدث بالقانون التنظيمي 100.13، يسهر على استقلال القضاء وعلى النظام الأساسي للقضاة المنظم بالقانون التنظيمي 106.13." }
    }
  },
  10: {
    fr: {
      title: "Cas pratique — Trois semaines avant l'écrit",
      lead: "Lisez les faits, puis répondez aux trois questions.",
      video: "cas-10.mp4",
      facts: "À trois semaines de l'épreuve écrite, un candidat n'a révisé que deux matières sur les dix et n'a rédigé aucun sujet. Il dispose de quinze heures par semaine.",
      quiz: [
        { q: "Quelle est la méthode en trois temps ?", o: ["Lire la carte, résumer en fiches, s'exercer et corriger", "Lire, relire, attendre", "Copier, mémoriser, oublier", "Regarder, écouter, discuter"], a: 0, e: "Lire la carte, résumer en fiches, puis s'exercer et corriger chaque erreur." },
        { q: "Quelle structure pour la réponse ?", o: ["Introduction, développement structuré, conclusion", "Un paragraphe unique", "Une liste de textes", "Un résumé sans plan"], a: 0, e: "Introduction, développement structuré, conclusion." }
      ],
      open: { q: "Proposez un plan pour les trois semaines restantes.", a: "Il faut d'abord lire la carte des dix unités pour situer les matières à fort coefficient, puis construire une fiche par unité en trois passages : lire, résumer, s'exercer. Les quinze heures hebdomadaires se répartissent entre les matières à fort coefficient en priorité et un sujet corrigé par semaine, en reprenant chaque erreur. La dernière semaine est consacrée aux révisions des fiches et à un sujet complet en temps limité." }
    },
    ar: {
      title: "حالة عملية — ثلاثة أسابيع قبل الكتابي",
      lead: "اقرأ الوقائع، ثم أجب عن الأسئلة الثلاثة.",
      video: "cas-10.mp4",
      facts: "قبل ثلاثة أسابيع من الاختبار الكتابي، لم يراجع المترشح سوى مادتين من عشر، ولم ينجز أي موضوع. وله خمس عشرة ساعة في الأسبوع.",
      quiz: [
        { q: "ما المنهجية في ثلاث مراحل ؟", o: ["قراءة الخريطة، التلخيص في بطاقات، التدرب والتصحيح", "القراءة، إعادة القراءة، الانتظار", "النسخ، الحفظ، النسيان", "المشاهدة، الاستماع، المناقشة"], a: 0, e: "قراءة الخريطة، ثم التلخيص في بطاقات، ثم التدرب وتصحيح كل خطأ." },
        { q: "ما بنية الجواب ؟", o: ["مقدمة، عرض منظم، خاتمة", "فقرة واحدة", "قائمة نصوص", "ملخص بلا خطة"], a: 0, e: "مقدمة، عرض منظم، خاتمة." }
      ],
      open: { q: "اقترح خطة للأسابيع الثلاثة المتبقية.", a: "يبدأ بقراءة خريطة الوحدات العشر لتحديد المواد ذات المعامل المرتفع، ثم يبني بطاقة لكل وحدة في ثلاث مراحل: القراءة، والتلخيص، والتدرب. وتُوزع خمس عشرة ساعة أسبوعياً بين المواد ذات المعامل المرتفع أولاً، مع موضوع مصحح كل أسبوع مع تصحيح كل خطأ. ويُخصص الأسبوع الأخير لمراجعة البطاقات وإنجاز موضوع كامل في وقت محدد." }
    }
  }
};

const UNITS=[
{id:1,
 fr:{short:"Droit civil",title:"Unité 1 — Droit civil",cards:[
  {t:"Trois fondements",b:"Trois théories expliquent l'obligation de réparer : la faute, le risque supporté par celui qui profite de l'activité, et la garantie fondée sur des présomptions légales.",r:"Introduction"},
  {t:"Article 77",b:"Quatre conditions : un fait accompli avec discernement, illicite, un dommage matériel ou moral, et un lien de causalité direct.",r:"Art. 77"},
  {t:"Article 78",b:"La faute est définie par la loi : omettre ce que l'on devait faire, ou faire ce que l'on devait s'abstenir de faire, sans intention de nuire.",r:"Art. 78"},
  {t:"Clause d'irresponsabilité",b:"La dernière disposition de l'article 77 déclare sans effet toute clause contraire : l'exonération anticipée est écartée.",r:"Art. 77 in fine"}],
  quiz:[
  {q:"Combien de conditions l'article 77 pose-t-il ?",o:["Trois","Quatre","Cinq","Deux"],a:1,e:"Fait, illicéité, dommage, lien direct."},
  {q:"Quel est l'effet d'une clause contraire à l'article 77 ?",o:["Elle est valable","Elle est sans effet","Elle réduit la réparation","Elle dépend du juge"],a:1,e:"La loi écarte toute clause contraire."},
  {q:"L'article 78 exige-t-il l'intention de nuire ?",o:["Oui","Non","Seulement au pénal","Selon le juge"],a:1,e:"La faute non intentionnelle suffit."},
  {q:"Qui répond de la chose que l'on a sous sa garde ?",o:["Art. 85","Art. 88","Art. 89","Art. 96"],a:1,e:"La garde est organisée par l'article 88."}]},
 ar:{short:"القانون المدني",title:"الوحدة 1 — القانون المدني",cards:[
  {t:"ثلاث نظريات",b:"ثلاث نظريات تفسر الإلزام بالتعويض: الخطأ، وتحمل التبعة على من ينتفع بالنشاط، والضمان القائم على قرائن قانونية.",r:"مدخل"},
  {t:"الفصل 77",b:"أربعة شروط: فعل صادر عن بينة واختيار، غير مأذون به، أحدث ضررا ماديا أو معنويا، وكان هو السبب المباشر.",r:"الفصل 77"},
  {t:"الفصل 78",b:"يعرف الخطأ تشريعيا: ترك ما كان يجب فعله، أو فعل ما كان يجب الإمساك عنه، دون قصد إحداث الضرر.",r:"الفصل 78"},
  {t:"شرط الإعفاء",b:"الفقرة الأخيرة من الفصل 77 تجعل كل شرط مخالف عديم الأثر: الإعفاء المسبق لا يعتد به.",r:"الفصل 77"}],
  quiz:[
  {q:"كم شرطا يشترط الفصل 77؟",o:["ثلاثة","أربعة","خمسة","اثنان"],a:1,e:"فعل، عدم الإذن، ضرر، سبب مباشر."},
  {q:"ما أثر شرط مخالف للفصل 77؟",o:["صحيح","عديم الأثر","يخفف التعويض","يرجع للقاضي"],a:1,e:"النص يبطل كل شرط مخالف."},
  {q:"هل يشترط الفصل 78 قصد إحداث الضرر؟",o:["نعم","لا","في الجنائي فقط","حسب القاضي"],a:1,e:"الخطأ غير العمدي يكفي."},
  {q:"من يسأل عن الشيء الذي في حراسته؟",o:["الفصل 85","الفصل 88","الفصل 89","الفصل 96"],a:1,e:"الحراسة ينظمها الفصل 88."}]}},

{id:2,
 fr:{short:"Pénal général",title:"Unité 2 — Droit pénal général",cards:[
  {t:"Légalité",b:"Nulle infraction et nulle peine sans texte préalable : la loi pénale est d'interprétation stricte.",r:"Principe"},
  {t:"Trois éléments",b:"Élément légal, élément matériel, élément moral : les trois doivent être réunis.",r:"Structure"},
  {t:"Coaction et complicité",b:"L'auteur principal accomplit les actes ; le complice aide, facilite ou incite.",r:"Participation"},
  {t:"Causes de justification",b:"Légitime défense, état de nécessité, ordre de la loi ou commandement de l'autorité légitime.",r:"Justification"}],
  quiz:[
  {q:"Combien d'éléments constitutifs ?",o:["Deux","Trois","Quatre","Cinq"],a:1,e:"Légal, matériel, moral."},
  {q:"Celui qui incite à l'infraction est…",o:["Auteur","Complice","Victime","Témoin"],a:1,e:"L'incitation relève de la complicité."},
  {q:"La légitime défense est…",o:["Une excuse","Une cause de justification","Une aggravation","Un sursis"],a:1,e:"Elle rend l'acte licite."},
  {q:"Les peines alternatives ont été introduites par…",o:["Loi 43.22","Loi 03.23","Loi 100.13","Loi 65.99"],a:0,e:"Loi 43.22."}]},
 ar:{short:"الجنائي العام",title:"الوحدة 2 — القانون الجنائي العام",cards:[
  {t:"الشرعية",b:"لا جريمة ولا عقوبة بلا نص سابق: النص الجنائي يفسر تفسيرا ضيقا.",r:"مبدأ"},
  {t:"الأركان الثلاثة",b:"الركن القانوني، والركن المادي، والركن المعنوي: لا تقوم الجريمة إلا بها.",r:"البنية"},
  {t:"المساهمة والمشاركة",b:"الفاعل الأصلي يقوم بالأفعال؛ والمشارك يساعد أو يحرض.",r:"المشاركة"},
  {t:"أسباب الإباحة",b:"الدفاع الشرعي، حالة الضرورة، أمر القانون أو أمر السلطة المختصة.",r:"الإباحة"}],
  quiz:[
  {q:"كم ركنا للجريمة؟",o:["اثنان","ثلاثة","أربعة","خمسة"],a:1,e:"قانوني، مادي، معنوي."},
  {q:"من يحرض على الجريمة يعتبر…",o:["فاعلا أصليا","مشاركا","ضحية","شاهدا"],a:1,e:"التحريض من صور المشاركة."},
  {q:"الدفاع الشرعي…",o:["عذر","سبب إباحة","ظرف تشديد","وقف تنفيذ"],a:1,e:"يجعل الفعل مباحا."},
  {q:"العقوبات البديلة أدخلها…",o:["القانون 43.22","القانون 03.23","القانون 100.13","القانون 65.99"],a:0,e:"القانون 43.22."}]}},

{id:3,
 fr:{short:"Pénal spécial",title:"Unité 3 — Infractions spéciales",cards:[
  {t:"Contre les personnes",b:"Atteintes à la vie, à l'intégrité physique, à la dignité et à la liberté.",r:"Personnes"},
  {t:"Contre les biens",b:"Vol, abus de confiance, escroquerie, recel.",r:"Biens"},
  {t:"Fonctionnaires",b:"Corruption, concussion, détournement de fonds, trafic d'influence.",r:"Probite"},
  {t:"Distinction clé",b:"Le vol suppose une soustraction ; l'abus de confiance suppose une remise préalable et volontaire.",r:"Comparaison"}],
  quiz:[
  {q:"L'abus de confiance suppose…",o:["Une soustraction","Une remise préalable","Une effraction","Un écrit"],a:1,e:"La remise distingue l'abus du vol."},
  {q:"La corruption vise d'abord…",o:["Les biens","Les fonctionnaires","La famille","Le commerce"],a:1,e:"Atteinte à la probité publique."},
  {q:"Le recel consiste à…",o:["Voler","Détenir le produit d'une infraction","Escroquer","Menacer"],a:1,e:"Détenir ou profiter du produit."},
  {q:"L'escroquerie repose sur…",o:["La violence","Des manœuvres frauduleuses","Une ruse sans effet","Une erreur spontanée"],a:1,e:"Les manœuvres déterminent la remise."}]},
 ar:{short:"الجرائم الخاصة",title:"الوحدة 3 — الجرائم الخاصة",cards:[
  {t:"جرائم الأشخاص",b:"الاعتداء على الحياة والسلامة الجسدية والكرامة والحرية.",r:"الأشخاص"},
  {t:"جرائم الأموال",b:"السرقة، خيانة الأمانة، النصب، إخفاء الأشياء المتحصلة من جريمة.",r:"الأموال"},
  {t:"جرائم الموظفين",b:"الرشوة، الارتشاء، اختلاس المال العام، استغلال النفوذ.",r:"الثقة العامة"},
  {t:"التمييز الحاسم",b:"السرقة تقتضي الانتزاع؛ وخيانة الأمانة تقتضي تسليما سابقا إراديا.",r:"مقارنة"}],
  quiz:[
  {q:"خيانة الأمانة تقتضي…",o:["انتزاعا","تسليما سابقا","كسرا","عقدا مكتوبا"],a:1,e:"التسليم يميزها عن السرقة."},
  {q:"الرشوة تستهدف أولا…",o:["الأموال","الموظفين","الأسرة","التجارة"],a:1,e:"اعتداء على الثقة العامة."},
  {q:"إخفاء الأشياء المتحصلة من جريمة يعني…",o:["السرقة","حيازة أو الانتفاع بالمتحصل","النصب","التهديد"],a:1,e:"حيازة المتحصل."},
  {q:"النصب يقوم على…",o:["العنف","أساليب احتيالية","حيلة بلا أثر","خطأ تلقائي"],a:1,e:"الأساليب الاحتيالية تحمل على التسليم."}]}},

{id:4,
 fr:{short:"Procédure pénale",title:"Unité 4 — Procédure pénale",cards:[
  {t:"Action publique",b:"Mise en mouvement par le ministère public ; la victime peut se constituer partie civile.",r:"Action"},
  {t:"Enquête",b:"La police judiciaire agit sous la direction du parquet ; elle constate et rassemble les preuves.",r:"Enquête"},
  {t:"Compétence",b:"La compétence se détermine d'après la qualification donnée aux faits.",r:"Compétence"},
  {t:"Loi 03.23",b:"Modifie la loi 22.01 : publiée le 8 septembre 2025, en vigueur le 8 décembre 2025.",r:"Réforme"}],
  quiz:[
  {q:"Qui met en mouvement l'action publique ?",o:["La victime","Le ministère public","Le juge d'instruction","La police"],a:1,e:"Le parquet déclenche l'action."},
  {q:"La police judiciaire agit sous la direction…",o:["Du ministre","Du parquet","Du bâtonnier","Du préfet"],a:1,e:"Direction du ministère public."},
  {q:"Depuis quand la loi 03.23 s'applique-t-elle ?",o:["8 sept. 2025","8 déc. 2025","1 janv. 2026","22 janv. 2025"],a:1,e:"Entrée en vigueur le 8 décembre 2025."},
  {q:"La Cour de cassation est…",o:["Un troisième degré","Une juridiction de droit","Une cour d'appel","Un tribunal"],a:1,e:"Elle contrôle le droit, pas les faits."}]},
 ar:{short:"المسطرة الجنائية",title:"الوحدة 4 — المسطرة الجنائية",cards:[
  {t:"الدعوى العمومية",b:"تحركها النيابة العامة؛ وللمتضرر أن يطالب بحقه أمام القضاء الجنائي.",r:"الدعوى"},
  {t:"البحث التمهيدي",b:"الشرطة القضائية تعمل تحت إشراف النيابة العامة، وتثبت الوقائع وتجمع الأدلة.",r:"البحث"},
  {t:"الاختصاص",b:"يتحدد الاختصاص بحسب الوصف المعطى للوقائع.",r:"الاختصاص"},
  {t:"القانون 03.23",b:"يعدل القانون 22.01: نُشر في 8 شتنبر 2025، ودخل حيز التنفيذ في 8 دجنبر 2025.",r:"مستجد"}],
  quiz:[
  {q:"من يحرك الدعوى العمومية؟",o:["المتضرر","النيابة العامة","قاضي التحقيق","الشرطة"],a:1,e:"النيابة تحرك الدعوى."},
  {q:"الشرطة القضائية تعمل تحت إشراف…",o:["الوزير","النيابة العامة","المحامي","العامل"],a:1,e:"إشراف النيابة العامة."},
  {q:"منذ متى يسري القانون 03.23؟",o:["8 شتنبر 2025","8 دجنبر 2025","1 يناير 2026","22 يناير 2025"],a:1,e:"سريانه في 8 دجنبر 2025."},
  {q:"محكمة النقض…",o:["درجة ثالثة","محكمة قانون","محكمة استئناف","محكمة ابتدائية"],a:1,e:"تراقب القانون لا الوقائع."}]}},

{id:5,
 fr:{short:"Assurances",title:"Unité 5 — Code des assurances",cards:[
  {t:"Contrat",b:"L'assuré déclare sincèrement le risque ; une déclaration inexacte peut réduire ou annuler la garantie.",r:"Loi 17.99"},
  {t:"Action directe",b:"La victime peut agir directement contre l'assureur, dans les limites du contrat.",r:"Victime"},
  {t:"Fonds de garantie",b:"Il indemnise les victimes lorsque l'auteur est inconnu ou n'est pas assuré.",r:"Fonds"},
  {t:"Assurance des personnes",b:"Assurance en cas de décès et assurance en cas de vie.",r:"Personnes"}],
  quiz:[
  {q:"L'action directe appartient à…",o:["L'assureur","La victime","L'auteur","Le fonds"],a:1,e:"La victime agit contre l'assureur."},
  {q:"Le code des assurances est la loi…",o:["17.99","15.95","65.99","70.03"],a:0,e:"Loi 17.99."},
  {q:"Le fonds intervient si l'auteur est…",o:["Assuré","Inconnu ou non assuré","Mineur","Étranger"],a:1,e:"Défaut d'assurance ou auteur inconnu."},
  {q:"Une fausse déclaration du risque peut…",o:["Rester sans effet","Réduire ou annuler la garantie","Aggraver la peine","Être couverte"],a:1,e:"Sanction de la déclaration inexacte."}]},
 ar:{short:"التأمينات",title:"الوحدة 5 — مدونة التأمينات",cards:[
  {t:"العقد",b:"على المؤمن له التصريح الصادق بالمخاطر؛ والتصريح غير الصحيح قد يخفض الضمان أو يبطله.",r:"القانون 17.99"},
  {t:"الدعوى المباشرة",b:"للمتضرر أن يقيم دعواه مباشرة ضد المؤمن في حدود العقد.",r:"الضحية"},
  {t:"صندوق الضمان",b:"يعوض الضحايا عندما يكون الفاعل مجهولا أو غير مؤمن.",r:"الصندوق"},
  {t:"تأمين الأشخاص",b:"التأمين في حالة الوفاة والتأمين في حالة الحياة.",r:"الأشخاص"}],
  quiz:[
  {q:"الدعوى المباشرة من حق…",o:["المؤمن","المتضرر","الفاعل","الصندوق"],a:1,e:"المتضرر يخاصم المؤمن."},
  {q:"مدونة التأمينات هي القانون…",o:["17.99","15.95","65.99","70.03"],a:0,e:"القانون 17.99."},
  {q:"يتدخل الصندوق إذا كان الفاعل…",o:["مؤمنا","مجهولا أو غير مؤمن","قاصرا","أجنبيا"],a:1,e:"انعدام التأمين أو جهل الفاعل."},
  {q:"التصريح غير الصحيح بالمخاطر قد…",o:["لا أثر له","يخفض الضمان أو يبطله","يشدد العقوبة","يُغطى"],a:1,e:"جزاء التصريح غير الصحيح."}]}},

{id:6,
 fr:{short:"Droit commercial",title:"Unité 6 — Droit commercial",cards:[
  {t:"Commerçant",b:"Exerce des actes de commerce à titre habituel, en son nom et pour son compte.",r:"Loi 15.95"},
  {t:"Fonds de commerce",b:"Éléments corporels et incorporels : clientèle, enseigne, bail, matériel.",r:"Fonds"},
  {t:"Effets de commerce",b:"Lettre de change, billet à ordre, chèque.",r:"Titres"},
  {t:"Difficultés",b:"Prévention, redressement, puis liquidation si le redressement est impossible.",r:"Entreprise"}],
  quiz:[
  {q:"Le code de commerce est la loi…",o:["17.99","15.95","65.99","70.03"],a:1,e:"Loi 15.95."},
  {q:"La clientèle est un élément…",o:["Corporel","Incorporel","Fiscal","Public"],a:1,e:"Élément incorporel du fonds."},
  {q:"Qui émet la lettre de change ?",o:["Le tireur","Le bénéficiaire","La banque","Le juge"],a:0,e:"Le tireur crée le titre."},
  {q:"La procédure commence par…",o:["La liquidation","La prévention ou le redressement","La faillite","La saisie"],a:1,e:"Sauver l'entreprise d'abord."}]},
 ar:{short:"القانون التجاري",title:"الوحدة 6 — القانون التجاري",cards:[
  {t:"التاجر",b:"من يمارس الأعمال التجارية على سبيل الاعتياد، باسمه ولحسابه.",r:"القانون 15.95"},
  {t:"الأصل التجاري",b:"عناصر مادية ومعنوية: الزبناء، الاسم التجاري، الكراء، التجهيز.",r:"الأصل"},
  {t:"الأوراق التجارية",b:"الكمبيالة، السند الأمر، الشيك.",r:"الأوراق"},
  {t:"صعوبات المقاولة",b:"الوقاية، ثم الإنقاذ، ثم التسوية القضائية إذا تعذر الإنقاذ.",r:"المقاولة"}],
  quiz:[
  {q:"مدونة التجارة هي القانون…",o:["17.99","15.95","65.99","70.03"],a:1,e:"القانون 15.95."},
  {q:"الزبناء عنصر…",o:["مادي","معنوي","جبائي","عمومي"],a:1,e:"عنصر معنوي في الأصل التجاري."},
  {q:"من يسحب الكمبيالة؟",o:["الساحب","المستفيد","البنك","القاضي"],a:0,e:"الساحب ينشئ الورقة."},
  {q:"تبدأ المسطرة بـ…",o:["التصفية","الوقاية أو الإنقاذ","الإفلاس","الحجز"],a:1,e:"إنقاذ المقاولة أولا."}]}},

{id:7,
 fr:{short:"Code de la famille",title:"Unité 7 — Code de la famille",cards:[
  {t:"Code",b:"Loi 70.03, promulguée par dahir du 3 février 2004.",r:"70.03"},
  {t:"Mariage",b:"Consentement, capacité, dot, wali, témoins, absence d'empêchement.",r:"Formation"},
  {t:"Divorce",b:"Répudiation, divorce judiciaire, divorce par consentement mutuel.",r:"Dissolution"},
  {t:"Effets",b:"Filiation, garde, pension alimentaire, logement.",r:"Effets"}],
  quiz:[
  {q:"Le code de la famille est la loi…",o:["70.03","65.99","15.95","22.01"],a:0,e:"Loi 70.03 de 2004."},
  {q:"La dot est…",o:["Interdite","Un effet du mariage","Une option","Une sanction"],a:1,e:"Elle fait partie des effets."},
  {q:"La garde de l'enfant est confiée en priorité…",o:["Au père","À la mère","Au juge","Au tuteur"],a:1,e:"Ordre légal des titulaires."},
  {q:"Le projet de réforme du code…",o:["Est en vigueur","N'est pas encore en vigueur","A été annulé","Vise le pénal"],a:1,e:"Aucun texte nouveau n'est applicable."}]},
 ar:{short:"مدونة الأسرة",title:"الوحدة 7 — مدونة الأسرة",cards:[
  {t:"المدونة",b:"القانون 70.03، صادر بظهير 3 فبراير 2004.",r:"70.03"},
  {t:"الزواج",b:"الرضى، الأهلية، الصداق، الولي، الشهود، انعدام الموانع.",r:"الانعقاد"},
  {t:"الطلاق",b:"التطليق، الطلاق القضائي، الطلاق بالاتفاق.",r:"الانحلال"},
  {t:"الآثار",b:"النسب، الحضانة، النفقة، السكن.",r:"الآثار"}],
  quiz:[
  {q:"مدونة الأسرة هي القانون…",o:["70.03","65.99","15.95","22.01"],a:0,e:"القانون 70.03 لسنة 2004."},
  {q:"الصداق…",o:["ممنوع","من آثار الزواج","اختياري","عقوبة"],a:1,e:"من آثار عقد الزواج."},
  {q:"الحضانة تُسند أولا إلى…",o:["الأب","الأم","القاضي","الوصي"],a:1,e:"ترتيب قانوني للحاضنين."},
  {q:"مشروع مراجعة المدونة…",o:["نافذ","لم يدخل حيز النفاذ","أُلغي","يتعلق بالجنائي"],a:1,e:"لا نص جديد واجب التطبيق."}]}},

{id:8,
 fr:{short:"Droit du travail",title:"Unité 8 — Droit du travail",cards:[
  {t:"Contrat",b:"Loi 65.99 : contrat écrit, période d'essai, salaire, durée du travail.",r:"65.99"},
  {t:"Licenciement",b:"Le licenciement abusif ouvre droit à indemnité et dommages et intérêts.",r:"Rupture"},
  {t:"Conflits collectifs",b:"Négociation, conciliation, arbitrage.",r:"Collectif"},
  {t:"Accidents du travail",b:"Déclaration par l'employeur et réparation selon la réglementation.",r:"Sécurité"}],
  quiz:[
  {q:"Le code du travail est la loi…",o:["65.99","70.03","17.99","106.13"],a:0,e:"Loi 65.99."},
  {q:"Le licenciement abusif ouvre droit…",o:["À rien","À une indemnité et des dommages","À un sursis","À une amende"],a:1,e:"Réparation du préjudice."},
  {q:"La période d'essai doit être…",o:["Orale","Écrite","Ignorée","Double"],a:1,e:"Elle est encadrée par écrit."},
  {q:"L'accident du travail est déclaré…",o:["Au juge","À l'employeur","Au parquet","À la CNSS seulement"],a:1,e:"L'employeur déclare."}]},
 ar:{short:"قانون الشغل",title:"الوحدة 8 — قانون الشغل",cards:[
  {t:"العقد",b:"القانون 65.99: عقد مكتوب، فترة اختبار، أجر، مدة العمل.",r:"65.99"},
  {t:"الفصل التعسفي",b:"يرتب تعويضا عن الفصل و تعويضا عن الضرر.",r:"الإنهاء"},
  {t:"النزاعات الجماعية",b:"التفاوض، المصالحة، التحكيم.",r:"الجماعي"},
  {t:"حوادث الشغل",b:"تصريح المشغل والتعويض وفق الضوابط.",r:"السلامة"}],
  quiz:[
  {q:"مدونة الشغل هي القانون…",o:["65.99","70.03","17.99","106.13"],a:0,e:"القانون 65.99."},
  {q:"الفصل التعسفي يرتب…",o:["لا شيء","تعويضا ودرء ضرر","وقف التنفيذ","غرامة"],a:1,e:"جبر الضرر."},
  {q:"فترة الاختبار يجب أن تكون…",o:["شفهية","مكتوبة","مهملة","مضاعفة"],a:1,e:"مؤطرة كتابة."},
  {q:"حادثة الشغل تصرح بها…",o:["للقاضي","للمشغل","للنيابة","للصندوق فقط"],a:1,e:"المشغل يقوم بالتصريح."}]}},

{id:9,
 fr:{short:"Organisation judiciaire",title:"Unité 9 — Organisation judiciaire",cards:[
  {t:"Juridictions",b:"Tribunaux de première instance, cours d'appel, Cour de cassation.",r:"Structure"},
  {t:"CSPJ",b:"Conseil supérieur du pouvoir judiciaire : loi organique 100.13.",r:"100.13"},
  {t:"Statut des magistrats",b:"Loi organique 106.13, modifiée notamment par les lois 14.22 et 9.25.",r:"106.13"},
  {t:"Aide juridictionnelle",b:"Accordée aux personnes dont les ressources sont insuffisantes.",r:"Accès"}],
  quiz:[
  {q:"Le CSPJ est régi par…",o:["100.13","106.13","65.99","43.22"],a:0,e:"Loi organique 100.13."},
  {q:"Le statut des magistrats est…",o:["100.13","106.13","22.01","70.03"],a:1,e:"Loi organique 106.13."},
  {q:"La Cour de cassation juge…",o:["Les faits","Le droit","Les deux","Aucun"],a:1,e:"Contrôle de la règle de droit."},
  {q:"L'aide juridictionnelle dépend…",o:["Du mérite","Des ressources","De l'âge","Du sexe"],a:1,e:"Critère des ressources."}]},
 ar:{short:"التنظيم القضائي",title:"الوحدة 9 — التنظيم القضائي",cards:[
  {t:"المحاكم",b:"المحاكم الابتدائية، محاكم الاستئناف، محكمة النقض.",r:"البنية"},
  {t:"المجلس الأعلى",b:"المجلس الأعلى للسلطة القضائية: القانون التنظيمي 100.13.",r:"100.13"},
  {t:"النظام الأساسي",b:"القانون التنظيمي 106.13، معدل بالقانونين 14.22 و9.25.",r:"106.13"},
  {t:"المساعدة القضائية",b:"تُمْنح لمن لا تكفي موارده لتغطية مصاريف الدعوى.",r:"الولوج"}],
  quiz:[
  {q:"المجلس الأعلى للسلطة القضائية ينظمه…",o:["100.13","106.13","65.99","43.22"],a:0,e:"القانون التنظيمي 100.13."},
  {q:"النظام الأساسي للقضاة هو…",o:["100.13","106.13","22.01","70.03"],a:1,e:"القانون التنظيمي 106.13."},
  {q:"محكمة النقض تنظر في…",o:["الوقائع","القانون","الاثنين","لا شيء"],a:1,e:"مراقبة قاعدة القانون."},
  {q:"المساعدة القضائية تتوقف على…",o:["الجدارة","الموارد","السن","الجنس"],a:1,e:"معيار الموارد."}]}},

{id:10,
 fr:{short:"Méthode et examen",title:"Unité 10 — Méthode et examen",cards:[
  {t:"Trois lectures",b:"Lire la carte, résumer en fiches, puis s'exercer et corriger chaque erreur.",r:"Méthode"},
  {t:"Plan de huit semaines",b:"Quinze heures par semaine, en commençant par les matières à fort coefficient.",r:"Planning"},
  {t:"Examen",b:"Épreuve écrite portant sur les matières, puis oral ; s'entraîner sur sujet corrigé.",r:"Épreuve"},
  {t:"Réponse",b:"Introduction, développement structuré, conclusion ; citer le texte seulement quand il est sûr.",r:"Rédaction"}],
  quiz:[
  {q:"La méthode propose…",o:["Une lecture","Trois lectures","Cinq lectures","Aucune"],a:1,e:"Carte, fiches, exercice."},
  {q:"Le plan de révision dure…",o:["4 semaines","8 semaines","12 semaines","6 mois"],a:1,e:"Huit semaines, 15 h par semaine."},
  {q:"Si le numéro d'article n'est pas sûr…",o:["On l'invente","On expose sans numéro","On cite un arrêt","On saute"],a:1,e:"Le contenu d'abord, le numéro ensuite."},
  {q:"Combien d'heures par semaine ?",o:["5","10","15","20"],a:2,e:"Quinze heures."}]},
 ar:{short:"المنهجية والامتحان",title:"الوحدة 10 — المنهجية والامتحان",cards:[
  {t:"ثلاث قراءات",b:"قراءة الخريطة، ثم التلخيص في بطاقات، ثم التمرين وتصحيح كل خطأ.",r:"المنهجية"},
  {t:"خطة ثمانية أسابيع",b:"خمس عشرة ساعة في الأسبوع، والبدء بالمواد ذات المعامل المرتفع.",r:"التخطيط"},
  {t:"الامتحان",b:"اختبار كتابي في المواد ثم شفوي؛ والتدريب على موضوع مصحح.",r:"الاختبار"},
  {t:"الإجابة",b:"مقدمة، عرض منظم، خاتمة؛ ولا يُذكر الرقم إلا عند التأكد.",r:"التحرير"}],
  quiz:[
  {q:"تقترح المنهجية…",o:["قراءة واحدة","ثلاث قراءات","خمس قراءات","لا شيء"],a:1,e:"خريطة، بطاقات، تمرين."},
  {q:"خطة المراجعة تدوم…",o:["4 أسابيع","8 أسابيع","12 أسبوعا","6 أشهر"],a:1,e:"ثمانية أسابيع، 15 ساعة أسبوعيا."},
  {q:"إذا لم يتأكد رقم الفصل…",o:["يُختلق","يُعرض المضمون دون رقم","يُستشهد بقرار","تُحذف الإجابة"],a:1,e:"المضمون أولا، والرقم بعده."},
  {q:"كم ساعة في الأسبوع؟",o:["5","10","15","20"],a:2,e:"خمس عشرة ساعة."}]}}
];
