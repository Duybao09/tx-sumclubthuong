// server.js
import express from 'express';
import axios from 'axios';
import { getPatternFromHistory, predictNext } from './predictor.js';

const app = express();
const PORT = process.env.PORT || 10000;

let latestData = null;

async function fetchData() {
  try {
    const res = await axios.get('https://taixiu.gsum01.com/api/luckydice/GetSoiCau');
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const data = res.data;
      const current = data[0];
      const pattern = getPatternFromHistory(data);
      const { duDoan, doTinCay } = predictNext(pattern);

      latestData = {
        id: "duybao0921",
        Phien: current.Phien,
        phien_hien_tai: current.Phien + 1,
        Xuc_xac_1: current.XucXac1,
        Xuc_xac_2: current.XucXac2,
        Xuc_xac_3: current.XucXac3,
        Tong: current.Tong,
        Ket_qua: current.Tong >= 11 ? "Tài" : "Xỉu",
        Pattern: pattern,
        Du_doan: duDoan,
        Do_tin_cay: doTinCay
      };
    }
  } catch (err) {
    console.error("❌ Lỗi lấy dữ liệu:", err.message);
  }
}

app.get('/api/du-doan', (req, res) => {
  if (!latestData) {
    return res.json({ message: "Chưa có dữ liệu dự đoán." });
  }
  res.json(latestData);
});

setInterval(fetchData, 10000);
fetchData();

app.listen(PORT, () => console.log(`✅ Server đang chạy tại cổng ${PORT}`));