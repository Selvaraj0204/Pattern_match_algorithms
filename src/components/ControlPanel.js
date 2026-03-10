import { Button } from "antd"

export default function ControlPanel({ start, next, reset }) {

    return (

        <div style={{ marginTop: 20 }}>

            <Button type="primary" onClick={start}>Start</Button>

            <Button style={{ marginLeft: 10 }} onClick={next}>
                Next Step
            </Button>

            <Button style={{ marginLeft: 10 }} danger onClick={reset}>
                Reset
            </Button>

        </div>

    )

}