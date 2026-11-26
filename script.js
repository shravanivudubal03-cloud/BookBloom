(function () {
  var KEY = 'bookbloom';
  var seed = [
    ['Introduction to Algorithms', 'Thomas H. Cormen', 'IT'],
    ['Computer Networks', 'Andrew S. Tanenbaum', 'IT'],
    ['Operating System Concepts', 'Silberschatz, Galvin, Gagne', 'IT'],
    ['Database System Concepts', 'Silberschatz, Korth, Sudarshan', 'IT'],
    ['Clean Code', 'Robert C. Martin', 'IT'],
    ['Artificial Intelligence: A Modern Approach', 'Russell and Norvig', 'IT'],
    ['Data Structures Using C', 'Reema Thareja', 'MCA'],
    ['Java: The Complete Reference', 'Herbert Schildt', 'MCA'],
    ['Software Engineering', 'Roger S. Pressman', 'MCA'],
    ['Fundamentals of Computer Algorithms', 'Horowitz and Sahni', 'MCA'],
    ['Discrete Mathematics and Its Applications', 'Kenneth H. Rosen', 'MCA'],
    ['Let Us C', 'Yashavant Kanetkar', 'MCA']
  ].map(function (s, i) { return { id: i + 1, title: s[0], author: s[1], cat: s[2], status: 'want' }; });

  var books = null;
  try { books = JSON.parse(localStorage.getItem(KEY)); } catch (e) { books = null; }
  if (!Array.isArray(books)) books = seed;

  var cat = 'all';
  var labels = { want: 'Want to read', reading: 'Reading', done: 'Finished' };
  var $ = function (id) { return document.getElementById(id); };

  function save() { try { localStorage.setItem(KEY, JSON.stringify(books)); } catch (e) {} }

  function render() {
    var q = $('q').value.toLowerCase();
    var f = $('filter').value;
    var list = $('list');
    list.innerHTML = '';
    var shown = books.filter(function (b) {
      return (cat === 'all' || b.cat === cat) && (f === 'all' || b.status === f) &&
        (b.title + ' ' + b.author).toLowerCase().indexOf(q) !== -1;
    });
    if (!shown.length) {
      var em = document.createElement('div');
      em.className = 'empty';
      em.textContent = books.length ? 'No books match. Try a different search or filter.' : 'Your shelf is empty. Add your first book above.';
      list.appendChild(em);
    }
    shown.forEach(function (b) {
      var li = document.createElement('li');
      var info = document.createElement('div'); info.className = 'info';
      var t = document.createElement('div'); t.className = 't'; t.textContent = b.title;
      var a = document.createElement('div'); a.className = 'a'; a.textContent = b.author;
      info.appendChild(t); info.appendChild(a);

      var tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = b.cat;

      var sel = document.createElement('select'); sel.setAttribute('aria-label', 'Status');
      Object.keys(labels).forEach(function (k) {
        var o = document.createElement('option'); o.value = k; o.textContent = labels[k];
        if (b.status === k) o.selected = true; sel.appendChild(o);
      });
      sel.addEventListener('change', function () { b.status = sel.value; save(); render(); });

      var x = document.createElement('button'); x.type = 'button'; x.className = 'x';
      x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Delete ' + b.title);
      x.addEventListener('click', function () {
        books = books.filter(function (z) { return z.id !== b.id; }); save(); render();
      });

      li.appendChild(info); li.appendChild(tag); li.appendChild(sel); li.appendChild(x);
      list.appendChild(li);
    });
    $('count').textContent = shown.length + ' of ' + books.length + ' books';
  }

  function addBook() {
    var t = $('title'), a = $('author');
    var title = t.value.trim(), author = a.value.trim();
    if (!title) { t.focus(); return; }
    books.unshift({ id: Date.now(), title: title, author: author || 'Unknown author', cat: $('cat').value, status: 'want' });
    t.value = ''; a.value = ''; t.focus();
    save(); render();
  }

  $('addBtn').addEventListener('click', addBook);
  $('title').addEventListener('keydown', function (e) { if (e.key === 'Enter') addBook(); });
  $('author').addEventListener('keydown', function (e) { if (e.key === 'Enter') addBook(); });
  $('q').addEventListener('input', render);
  $('filter').addEventListener('change', render);
  $('chips').addEventListener('click', function (e) {
    var c = e.target.getAttribute('data-c');
    if (!c) return;
    cat = c;
    Array.prototype.forEach.call($('chips').children, function (el) {
      el.classList.toggle('on', el.getAttribute('data-c') === c);
    });
    render();
  });
  render();
})();