

type MessageStrategy = {
    min: number
    max: number
    getMessage: () => string
}

const progressStrategies: MessageStrategy[] = [
    {
        min: 0,
        max: 10,
        getMessage: () =>
            "يا صديقي، لسه ما بدأتش؟ زمايلك سبقوك بمراحل! سجل اسمك في الـ Leaderboard دلوقتي. 🏃‍♂️",
    },
    {
        min: 11,
        max: 30,
        getMessage: () =>
            "بداية مش بطالة، بس الـ Leaderboard محتاجة منك مجهود أكبر عشان تشوف اسمك فيها. هيا نتحرك! ⚡",
    },
    {
        min: 31,
        max: 50,
        getMessage: () =>
            "أداء جيد! أنت في نص الطريق، بس محتاج سرعة عشان تلحق المراكز اللي قدامك في OCP. 🎯",
    },
    {
        min: 51,
        max: 70,
        getMessage: () =>
            "عظيم، أنت في المربع الذهبي! أدائك دلوقتي أفضل من ٦٠% من زملائك. فاضلك خطوة صغيرة على التوب. ✨",
    },
    {
        min: 71,
        max: 90,
        getMessage: () =>
            "أداء احترافي بامتياز! اسمك منور في الـ Leaderboard. حافظ على مستواك، المركز الأول قريب جداً. 🌟",
    },
    {
        min: 91,
        max: 100,
        getMessage: () =>
            "لا يمكن إيقافك! أنت نجم OCP الأول بلا منازع. خليك قدوة للجميع، وحافظ على القمة! 🥇",
    },
]

export function getProgressMessage(progress: number): string {
    const strategy = progressStrategies.find(
        (s) => progress >= s.min && progress <= s.max
    )
    return strategy ? strategy.getMessage() : "Keep going! 🚀"
}
