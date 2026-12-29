import type { ReactNode } from 'react'
import { Container, Row } from 'react-bootstrap'

const RowCard = ({ children }: { children: ReactNode }) => {
  return (
    <Container>
      <Row>{children}</Row>
    </Container>
  )
}

export default RowCard
