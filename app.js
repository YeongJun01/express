import express from 'express';
import tasks from './mock.js';

const PORT = 3000;
const app = express();
//첫번쨰 인자로 path, 두번쨰 인자로 콜백함수 전달,
// get 요청을 하면 콜백함수 실행 -> localhost:3000 들어가면 나옴
app.get('/', (req, res) => {
  //
  res.send('Hello Express');
});

app.get('/tasks', (req, res) => {
  /** 쿼리 파라미터
   *  - sort: 'oldest'인 경우 오래된 태스크 기준, 나머지 경우 새로운 태스크 기준
   *  - count: 태스크 개수
   */
  const sort = req.query.sort;
  const count = Number(req.query.count);
  const compareFn = sort === 'oldest' ? (a, b) => a.createdAt - b.createdAt : (a, b) => b.createdAt - a.createdAt;
  let newTasks = tasks.sort(compareFn);

  if (count) {
    newTasks = newTasks.slice(0, count);
  }
  res.send(newTasks);
});

// 실제 서버가 외부로부터 요청을 받기 위한 대기 상태 -> 준비되면 콘솔로그출력
app.listen(PORT, (err) => {
  console.log(`Server Started on ${PORT}`);
  console.log(err);
});
