import { motion } from "framer-motion"

export default function ArrayBox({ char, type }) {

    let color = "#fff"

    if (type === "match") color = "#4caf50"
    if (type === "mismatch") color = "#ff4d4f"
    if (type === "active") color = "#1890ff"

    return (

        <motion.div
            animate={{ scale: 1.1 }}
            style={{
                width: 45,
                height: 45,
                margin: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid black",
                borderRadius: 6,
                background: color,
                fontWeight: "bold",
                fontSize: 18
            }}
        >

            {char}

        </motion.div>

    )

}