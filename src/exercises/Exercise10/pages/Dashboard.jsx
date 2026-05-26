import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getBooksFromStorage } from '../utils/storage';

export default function Dashboard() {
  // TODO 1: Gọi getBooksFromStorage() và lưu kết quả vào biến `books`

  // TODO 2: Tính `totalBooks` = tổng số sách

  // TODO 3: Tính `availableBooks` = số sách có available === true

  // TODO 4: Tính `unavailableBooks` = số sách có available === false

  // TODO 5: Tính `genres` = số thể loại duy nhất (dùng Set để đếm)

  return (
    <Container className="mt-4" data-testid="dashboard-page">
      <h4 className="mb-4">📊 Dashboard</h4>

      <Row className="g-4 mb-5">
        <Col sm={6} lg={3}>
          <Card className="text-center shadow-sm border-primary">
            <Card.Body>
              <div style={{ fontSize: '2.5rem' }}>📚</div>
              <h2 className="fw-bold text-primary" data-testid="stat-total">
                {/* TODO 6: Hiển thị totalBooks */}0
              </h2>
              <div className="text-muted">Tổng Số Sách</div>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="text-center shadow-sm border-success">
            <Card.Body>
              <div style={{ fontSize: '2.5rem' }}>✅</div>
              <h2 className="fw-bold text-success" data-testid="stat-available">
                {/* TODO 7: Hiển thị availableBooks */}0
              </h2>
              <div className="text-muted">Còn Hàng</div>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="text-center shadow-sm border-danger">
            <Card.Body>
              <div style={{ fontSize: '2.5rem' }}>❌</div>
              <h2 className="fw-bold text-danger" data-testid="stat-unavailable">
                {/* TODO 8: Hiển thị unavailableBooks */}0
              </h2>
              <div className="text-muted">Hết Hàng</div>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={3}>
          <Card className="text-center shadow-sm border-info">
            <Card.Body>
              <div style={{ fontSize: '2.5rem' }}>🏷️</div>
              <h2 className="fw-bold text-info" data-testid="stat-genres">
                {/* TODO 9: Hiển thị số thể loại */}0
              </h2>
              <div className="text-muted">Thể Loại</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-3">
        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Header>⚡ Thao Tác Nhanh</Card.Header>
            <Card.Body className="d-flex flex-column gap-2">
              {/* TODO 10: Thêm 2 Button as={Link}:
                          - Đến "/books" label "📋 Xem Danh Sách Sách" variant="outline-primary"
                          - Đến "/books/new" label "+ Thêm Sách Mới" variant="primary" */}
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Header>📈 Sách Mới Nhất</Card.Header>
            <Card.Body>
              {/* TODO 11: Render 3 sách đầu tiên trong books dưới dạng list:
                          Mỗi sách: <div className="d-flex justify-content-between py-1 border-bottom">
                            <span>{book.title}</span>
                            <Link to={`/books/${book.id}`}>Chi tiết</Link>
                          </div> */}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
