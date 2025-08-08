import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import data from "../data";
import styled from "styled-components";

function DetailPage(props) {

  // const location = useLocation();
  // const { item } = location.state;
  const { id } = useParams();
  const item = data.find(item => item.id == id);

  const navigate = useNavigate();

  const OrderButton = styled.button`
    background : ${props => props.color};
    padding : 10px 20px;
    border : none;
    border-radius: 10px;
  `

  // 기존에 있는 컴포넌트 복사해서 재사용
  const newOrderButton = styled(OrderButton)`
    color : red;
  `

  const [count, setCount] = useState(0);
  const [alert, setAlert] = useState(true);
  const [text, setText] = useState('');
  const [showText, setShowText] = useState(false);


  // React 컴포넌트는 렌더링이 먼저 되고, 그 다음에 useEffect()가 실행됩니다.
  useEffect(() => {
    if (item == undefined) {
      navigate('/404');
    } else {
      isNaN(text) ? setShowText(true) : setShowText(false);

      const timer = setTimeout(() => { setAlert(false) }, 2000);
      return () => {
        clearTimeout(timer);
      }

    }

  }, [text]); // 빈 배열이면 컴포넌트가 처음 마운트될 때만 실행됨

  if (item == undefined) { return null }

  return (
    <>
      <div className="container">

        {
          !alert ? null :
            <div className="alert alert-warning">
              2초 이내 구매시 할인
            </div>
        }

        <div className="row">
          <div className="col-md-6">
            <img src={item.img} width="100%" />
          </div>
          <div className="col-md-6">
            <h4 className="pt-5">{item.title}</h4>
            <p>{item.content}</p>
            <p>{item.price}원</p>
            <button className="btn btn-danger">주문하기</button>
            <OrderButton color='#999'>주문하기</OrderButton>
            <button onClick={() => { setCount(count + 1) }}>+</button>
            <p>{count}개</p>
            {console.log(showText)}
            {showText ?
              <div>숫자만 입력해주세요</div>
              : null
            }
            <input type="text" onChange={(e) => { setText(e.target.value) }} />
          </div>
        </div>
      </div>
    </>
  );


}

export default DetailPage;