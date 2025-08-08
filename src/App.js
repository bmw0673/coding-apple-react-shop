import './App.css';
import { Button, Navbar, Container, Nav, Row, Col } from 'react-bootstrap';
import bg from './img/bg.png';
import { useState } from 'react';
import data from './data.js'
import { Routes, Route, Link, useNavigate, Outlet, useLocation } from 'react-router-dom'
import DetailPage from './pages/detail.js'
import MainPage from './pages/main.js'
import NotFound from './pages/notFound.js'

function App() {

  // 페이지 이동을 도와주는 함수
  const navigate = useNavigate();

  return (
    <div className="App">
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            {/* <Nav.Link href="/about">about</Nav.Link> */}
            {/* <Nav.Link onClick={() => { navigate('-1') }} >뒤로가기</Nav.Link> */}
            <Nav.Link onClick={() => { navigate('/about') }} >about</Nav.Link>
            <Nav.Link onClick={() => { navigate('/event') }} >event</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* <Link to=''>링크</Link> */}

      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='*' element={<NotFound />} />
        <Route path='/detail/:id' element={<DetailPage />} />
        <Route path='/about' element={<AboutPage />}>
          <Route path='company' element={<div>회사소개</div>} />
        </Route>
        <Route path='/event' element={<EventPage />}>
          <Route path='one' element={<div>첫 주문시 양배추즙 서비스</div>} />
          <Route path='two' element={<div>생일기념 쿠폰 받기</div>} />
        </Route>
      </Routes>

    </div>
  );
}

function EventPage() {
  // 페이지 이동을 도와주는 함수
  const navigate = useNavigate();

  // 상세 이벤트 페이지일 때는 메뉴 숨기기
  const location = useLocation();
  const isDetailPage = location.pathname == '/event' ? false : true;

  return (
    <>
      <h4>오늘의 이벤트</h4>

      {isDetailPage ? null :
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <div onClick={() => { navigate('/event/one'); }}>첫번째 이벤트</div>
          <div onClick={() => { navigate('/event/two'); }}>두번째 이벤트</div>
        </div>
      }

      <Outlet></Outlet>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <div>어바웃페이지</div>

      {/* Nested Routes가 들어갈 공간( 부모 컴포넌트와 같이 보여줌) */}
      <Outlet></Outlet>
    </>
  )
}

export default App;
