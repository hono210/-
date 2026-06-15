const API_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('showJson');
  if (btn) btn.addEventListener('click', loadTableJson);
  
  const form = document.getElementById('planForm');
  if (form) form.addEventListener('submit', insertPlan);

  loadTableJson();
});

async function loadTableJson() {
  const pre = document.getElementById('tableJson');
  if (!pre) return;
  pre.textContent = '読み込み中...';

  try {
    const response = await fetch(`${API_URL}/data_allowances`);
    const tableData = await response.json();
    pre.textContent = JSON.stringify(tableData, null, 2);
  } catch (error) {
    pre.textContent = `エラー: ${error.message}`;
  }
}

async function insertPlan(event) {
  event.preventDefault();

  const pre = document.getElementById('tableJson');
  if (!pre) return;

  // carrier_id と plan_name のみを取得
  const carrierId = Number(document.getElementById('carrierId').value);
  const planName = document.getElementById('planName').value;

  pre.textContent = '送信中...';

  try {
    const response = await fetch(`${API_URL}/plans`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // carrier_id と plan_name のみを送信
      body: JSON.stringify({ 
        carrier_id: carrierId, 
        plan_name: planName 
      })
    });

    const data = await response.json();
    pre.textContent = JSON.stringify(data, null, 2);

    await loadTableJson();
  } catch (error) {
    pre.textContent = `エラー: ${error.message}`;
  }
}