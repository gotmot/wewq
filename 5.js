function loadData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isSuccess = Math.random() < 0.5;

      if (isSuccess) {
        resolve({
          status: 'success',
          data: { id: 123, title: 'Пример данных', items: ['A', 'B', 'C'] },
        });
      } else {
        reject(new Error('Не удалось загрузить данные: произошла ошибка сервера'));
      }
    }, 1500);
  });
}

loadData()
  .then(result => {
    console.log(' Данные успешно загружены:', result);
  })
  .catch(error => {
    console.error(' Ошибка загрузки:', error.message);
  });
