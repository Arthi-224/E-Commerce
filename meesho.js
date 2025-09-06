
      let isVisible = false;

  function showContent() {
    const sections = document.querySelectorAll('.dropdown-content');
    isVisible = !isVisible;

    sections.forEach(section => {
      section.classList.toggle('active', isVisible);
    });
      
    }

    
      let notVisible = false;

  function SectionContent() {
    const loads= document.querySelectorAll('.content');
    notVisible = !notVisible;

    loads.forEach(load => {
      load.classList.toggle('active', notVisible);
    });
      
    }

    let Visible = false;

  function colorContent() {
    const loading= document.querySelectorAll('.color-content');
    Visible = !Visible;

    loading.forEach(load => {
      load.classList.toggle('active', Visible);
    });
      
    }