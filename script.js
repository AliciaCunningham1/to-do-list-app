f.addEventListener('submit', (e) => {
    e.preventDefault();
    let txt = i.value.trim();
    if (!txt) return;
    tasks.push({ id: Date.now(), title: txt, done: false });
    i.value = '';
    showTasks();
});
