import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { DATABASE_URL, PORT } from './constants.js';
import Task from './task.js';

const app = express();

app.use(cors()); // 모든 Origin 대해 허용
app.use(express.json());

await mongoose.connect(DATABASE_URL);

app.post('/tasks', async (req, res) => {
  const data = req.body;
  const newTask = await Task.create(data);

  res.status(201).send(newTask);
});

app.get('/tasks', async (req, res) => {
  /** 쿼리 파라미터
   *  - sort: 'oldest'인 경우 오래된 태스크 기준, 나머지 경우 새로운 태스크 기준
   *  - count: 태스크 개수
   */
  const sort = req.query.sort;
  const count = Number(req.query.count) || 0;

  const sortOption = sort === 'oldest' ? ['createdAt', 'asc'] : ['createdAt,', 'desc'];
  const tasks = await Task.find().limit(count).sort([sortOption]);

  res.send(tasks);
});

app.get('/tasks/:id', async (req, res) => {
  const id = req.params.id;
  const task = await Task.findById(id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id' });
  }
});

app.patch('/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    const { body } = req;
    Object.keys(body).forEach((key) => {
      task[key] = body[key];
    });
    await task.save(); //해당 task저장해야만 반영이 됨
    res.send(task);
  } else {
    res.status(404).send({ massage: 'Cannot find given id ' });
  }
});

app.delete('/tasks/:id', async (req, res) => {
  const id = req.params.id;
  const task = await Task.findByIdAndDelete(id);
  if (task) {
    res.sendStatus(200);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

// 실제 서버가 외부로부터 요청을 받기 위한 대기 상태 -> 준비되면 콘솔로그출력
// 이게 있어야 서버에 띄울 수 있다.
app.listen(PORT, (err) => {
  console.log(`Server Started on ${PORT}`);
  console.log(err);
});
