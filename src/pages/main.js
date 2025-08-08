import { Button, Navbar, Container, Nav, Row, Col } from 'react-bootstrap';
import bg from '../img/bg.png';
import { useEffect, useState } from 'react';
import data from '../data.js'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function MainPage() {
  const [shoes, setShoes] = useState(data);
  const [curRaw, setCurRaw] = useState(1);

  const copy = [...shoes];
  useEffect(() => {
    const copy = data.map((shoe, index) => ({
      ...shoe,
      img: 'https://codingapple1.github.io/shop/shoes'+(index+1)+'.jpg',
    }));
    setShoes(copy);
  }, []); // 빈 배열: 처음 1번만 실행

  return (
    <>
      <div className='main-bg' style={{ backgroundImage: 'url(' + bg + ')' }}></div>

      <Container>
        <Row>
          {
            shoes.map(function (item, index) {
              return (
                <Card key={item.id} item={item} />
              )
            })
          }
        </Row>
        <button onClick={()=>{
          axios.get('https://codingapple1.github.io/shop/data' +(curRaw+1)+'.json').then((res)=>{
            const copy = [...shoes, ...res.data];
            copy.forEach((shoe, index)=>{
              shoe.img = 'https://codingapple1.github.io/shop/shoes'+(index+1)+'.jpg'
            })
            setShoes(copy);
            setCurRaw(curRaw+1)

          }).catch(()=>{
            console.log('실패함 ㅅㄱ')
          });
        }}>더보기</button>
      </Container>

    </>
  )
}

function Card(props) {
  const navigate = useNavigate();

  return (
    // <Col onClick={() => { navigate('/detail', { state: { item: props.item } }) }} >
    <Col md={4} onClick={() => { navigate('/detail/' + props.item.id) }} >
      {/* public폴더 안에 있는 이미지를 가져올 경우 
            1. import 필요없음 
            2. 서브주소에 프로젝트가 있는경우도 있으니 아래 process.env.PUBLIC_URL 추가권장
            */}
      {/* <img src={process.env.PUBLIC_URL + '/logo192.png'} />  */}
      <img src={props.item.img} width="80%" />
      <h4>{props.item.title}</h4>
      <p>{props.item.price}</p>
    </Col>
  )
}

export default MainPage