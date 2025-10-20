import express from 'express';

const PORT = 3000;
const app = express();
//첫번쨰 인자로 path, 두번쨰 인자로 콜백함수 전달,
// get 요청을 하면 콜백함수 실행 -> localhost:3000 들어가면 나옴
app.get('/', (req, res) => {
  //
  res.send('Hello Express');
});

// 실제 서버가 외부로부터 요청을 받기 위한 대기 상태 -> 준비되면 콘솔로그출력
app.listen(PORT, (err) => {
  console.log(`Server Started on ${PORT}`);
  console.log(err);
});
