import { Card } from "antd"

export default function ExplanationBox({ message }) {

  return (

    <Card
      title="Step Explanation"
      style={{ marginTop: 20 }}
    >

      <p>{message}</p>

    </Card>

  )

}