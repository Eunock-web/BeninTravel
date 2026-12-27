import { Star } from "lucide-react";

function Rating({ value }: { value: number }) {
    return (
        <div className="flex flex-row" role="img" aria-label={`Note : ${value} sur 5`}>
            {Array.from({ length: 5 }).map((_, index) => (
                <Star
                    key={index}
                    size={20}
                    className={index < Math.round(value) ? "text-amber-400 fill-current" : "text-gray-300"}
                />
            ))}
        </div>
    )
}

export default Rating
