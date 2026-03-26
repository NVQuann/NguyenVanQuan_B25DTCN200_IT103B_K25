let songs = JSON.parse(localStorage.getItem("songs")) || [];

let editId = null;

function renderSongs(list) {
  let table = document.getElementById("songTable");
  table.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    table.innerHTML += `
      <tr>
        <td>${list[i].id}</td>
        <td>${list[i].title}</td>
        <td>${list[i].artist}</td>
        <td>
          <button onclick="editSong(${list[i].id})">Sửa</button>
          <button onclick="deleteSong(${list[i].id})">Xóa</button>
        </td>
      </tr>
    `;
  }
}
window.onload = function () {
  renderSongs(songs);
};
function handleSubmit() {
  let title = document.getElementById("title").value;
  let artist = document.getElementById("artist").value;
  if (title === "" || artist === "") {
    alert("Không được để trống!");
    return;
  }
  if (editId === null) {
    let newId = 1;

    if (songs.length > 0) {
      newId = songs[songs.length - 1].id + 1;
    }

    let newSong = {
      id: newId,
      title: title,
      artist: artist,
    };

    songs.push(newSong);
  } else {
    for (let i = 0; i < songs.length; i++) {
      if (songs[i].id === editId) {
        songs[i].title = title;
        songs[i].artist = artist;
      }
    }

    editId = null;

    document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
    document.getElementById("submitBtn").innerText = "Thêm";
  }

  localStorage.setItem("songs", JSON.stringify(songs));

  document.getElementById("title").value = "";
  document.getElementById("artist").value = "";

  renderSongs(songs);
}

function editSong(id) {
  for (let i = 0; i < songs.length; i++) {
    if (songs[i].id === id) {
      document.getElementById("title").value = songs[i].title;
      document.getElementById("artist").value = songs[i].artist;

      editId = id;
    }
  }

  document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
  document.getElementById("submitBtn").innerText = "Cập nhật";
}

function deleteSong(id) {
  let check = confirm("Bạn có chắc muốn xóa không?");

  if (check) {
    let newList = [];

    for (let i = 0; i < songs.length; i++) {
      if (songs[i].id !== id) {
        newList.push(songs[i]);
      }
    }

    songs = newList;

    localStorage.setItem("songs", JSON.stringify(songs));
    renderSongs(songs);
  }
}
function searchSong() {
  let keyword = document.getElementById("search").value.toLowerCase();

  let result = [];

  for (let i = 0; i < songs.length; i++) {
    if (songs[i].title.toLowerCase().includes(keyword)) {
      result.push(songs[i]);
    }
  }

  renderSongs(result);
}
