/** Affiche en gras les passages entourés de ** dans les descriptions. */
function BoldText({ text }: { text: string }) {
    return (
        <>
            {text.split("**").map((part, index) =>
                index % 2 === 1 ? <strong key={index}>{part}</strong> : part
            )}
        </>
    )
}

export default BoldText
