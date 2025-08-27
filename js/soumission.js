document.addEventListener('DOMContentLoaded', function() {
  // Word counter for abstract
  const abstractArea = document.getElementById('article-abstract');
  const wordCount = document.querySelector('.word-count');
  
  if (abstractArea && wordCount) {
    abstractArea.addEventListener('input', function() {
      const text = this.value.trim();
      const words = text === '' ? 0 : text.split(/\s+/).length;
      
      wordCount.textContent = `${words}/400 mots`;
      
      // Visual indication when approaching/exceeding limit
      if (words > 400) {
        wordCount.style.color = 'var(--danger-color)';
      } else if (words > 300) {
        wordCount.style.color = 'var(--warning-color)';
      } else {
        wordCount.style.color = 'var(--text-lighter)';
      }
    });
  }
  
  // Add author functionality
  const addAuthorBtn = document.getElementById('add-author');
  const authorsContainer = document.getElementById('authors-container');
  
  if (addAuthorBtn && authorsContainer) {
    let authorCount = 1; // There's already one author field in the HTML
    
    addAuthorBtn.addEventListener('click', function() {
      authorCount++;
      
      const newAuthor = document.createElement('div');
      newAuthor.className = 'author-entry';
      newAuthor.innerHTML = `
        <div class="author-header">
          <h5>Auteur ${authorCount}</h5>
          <button type="button" class="remove-author" title="Supprimer cet auteur">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="form-group">
          <label for="author-name-${authorCount}">Nom complet de l'auteur *</label>
          <input type="text" id="author-name-${authorCount}" name="author-name-${authorCount}" required>
        </div>
        
        <div class="form-group">
          <label for="author-email-${authorCount}">Email de l'auteur *</label>
          <input type="email" id="author-email-${authorCount}" name="author-email-${authorCount}" required>
        </div>
        
        <div class="form-group">
          <label for="author-affiliation-${authorCount}">Affiliation *</label>
          <input type="text" id="author-affiliation-${authorCount}" name="author-affiliation-${authorCount}" required>
        </div>
        
        <div class="form-group">
          <label for="author-orcid-${authorCount}">ORCID (si disponible)</label>
          <input type="text" id="author-orcid-${authorCount}" name="author-orcid-${authorCount}">
        </div>
      `;
      
      // Style the author header
      const authorHeader = document.createElement('style');
      authorHeader.textContent = `
        .author-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
          padding-bottom: var(--spacing-xs);
          border-bottom: 1px solid var(--medium-gray);
        }
        
        .author-header h5 {
          font-size: var(--font-size-md);
          color: var(--primary-color);
          margin: 0;
        }
        
        .remove-author {
          background-color: var(--danger-color);
          color: white;
          border: none;
          border-radius: 50%;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color var(--transition-fast);
        }
        
        .remove-author:hover {
          background-color: #c82333;
        }
      `;
      
      document.head.appendChild(authorHeader);
      
      authorsContainer.appendChild(newAuthor);
      
      // Add event listener to remove button
      const removeBtn = newAuthor.querySelector('.remove-author');
      if (removeBtn) {
        removeBtn.addEventListener('click', function() {
          authorsContainer.removeChild(newAuthor);
          // Updating the author count would be complex here, so we'll leave the numbers as is
        });
      }
    });
  }
  
  // File input customization
  const fileInputs = document.querySelectorAll('input[type="file"]');
  
  fileInputs.forEach(input => {
    // Create custom file input styling
    const wrapper = document.createElement('div');
    wrapper.className = 'file-input-wrapper';
    
    const label = document.createElement('label');
    label.className = 'file-input-label';
    label.htmlFor = input.id;
    label.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Sélectionner des fichiers';
    
    const info = document.createElement('div');
    info.className = 'file-input-info';
    info.textContent = 'Aucun fichier sélectionné';
    
    // Style elements
    const style = document.createElement('style');
    style.textContent = `
      .file-input-wrapper {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-sm);
      }
      
      input[type="file"] {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        border: 0;
      }
      
      .file-input-label {
        display: inline-flex;
        align-items: center;
        padding: var(--spacing-sm) var(--spacing-md);
        background-color: var(--primary-color);
        color: white;
        border-radius: var(--border-radius-sm);
        cursor: pointer;
        font-weight: 500;
        transition: background-color var(--transition-fast);
        width: fit-content;
      }
      
      .file-input-label:hover {
        background-color: var(--secondary-color);
      }
      
      .file-input-label i {
        margin-right: var(--spacing-sm);
      }
      
      .file-input-info {
        font-size: var(--font-size-sm);
        color: var(--text-light);
      }
      
      .file-list {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-xs);
        margin-top: var(--spacing-sm);
      }
      
      .file-item {
        display: flex;
        align-items: center;
        padding: var(--spacing-xs) var(--spacing-sm);
        background-color: var(--light-gray);
        border-radius: var(--border-radius-sm);
        font-size: var(--font-size-sm);
      }
      
      .file-item i {
        margin-right: var(--spacing-sm);
        color: var(--primary-color);
      }
      
      .file-item .file-name {
        flex: 1;
      }
      
      .file-item .file-size {
        color: var(--text-light);
        margin-left: var(--spacing-sm);
      }
    `;
    
    document.head.appendChild(style);
    
    // Insert custom elements before the file input
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);
    wrapper.appendChild(label);
    wrapper.appendChild(info);
    
    // Add file list container
    const fileList = document.createElement('div');
    fileList.className = 'file-list';
    wrapper.appendChild(fileList);
    
    // Handle file selection
    input.addEventListener('change', function() {
      fileList.innerHTML = '';
      
      if (this.files.length > 0) {
        info.textContent = `${this.files.length} fichier(s) sélectionné(s)`;
        
        // Create file items
        Array.from(this.files).forEach(file => {
          const fileItem = document.createElement('div');
          fileItem.className = 'file-item';
          
          // Determine icon based on file type
          let icon = 'fa-file';
          if (file.type.includes('pdf')) {
            icon = 'fa-file-pdf';
          } else if (file.type.includes('word')) {
            icon = 'fa-file-word';
          } else if (file.type.includes('excel') || file.type.includes('spreadsheet')) {
            icon = 'fa-file-excel';
          } else if (file.type.includes('image')) {
            icon = 'fa-file-image';
          }
          
          // Format file size
          const sizes = ['B', 'KB', 'MB', 'GB'];
          let size = file.size;
          let sizeIndex = 0;
          while (size > 1024 && sizeIndex < sizes.length - 1) {
            size /= 1024;
            sizeIndex++;
          }
          const formattedSize = Math.round(size * 10) / 10 + ' ' + sizes[sizeIndex];
          
          fileItem.innerHTML = `
            <i class="fas ${icon}"></i>
            <div class="file-name">${file.name}</div>
            <div class="file-size">${formattedSize}</div>
          `;
          
          fileList.appendChild(fileItem);
        });
      } else {
        info.textContent = 'Aucun fichier sélectionné';
      }
    });
  });
  
  // Handle form submission
  const submissionForm = document.querySelector('.submission-form');
  
  if (submissionForm) {
    submissionForm.addEventListener('submit', function(e) {
     ;
      
      // Simple validation
      const requiredInputs = submissionForm.querySelectorAll('[required]');
      let isValid = true;
      
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          
          // Highlight invalid field
          input.style.borderColor = 'var(--danger-color)';
          
          // Add error message if not already present
          const formGroup = input.closest('.form-group');
          if (formGroup && !formGroup.querySelector('.error-message')) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.textContent = 'Ce champ est obligatoire';
            errorMsg.style.color = 'var(--danger-color)';
            errorMsg.style.fontSize = 'var(--font-size-sm)';
            errorMsg.style.marginTop = 'var(--spacing-xs)';
            formGroup.appendChild(errorMsg);
          }
        } else {
          // Reset styling
          input.style.borderColor = '';
          
          // Remove error message if exists
          const formGroup = input.closest('.form-group');
          if (formGroup) {
            const errorMsg = formGroup.querySelector('.error-message');
            if (errorMsg) formGroup.removeChild(errorMsg);
          }
        }
      });
      
      // Check abstract word count
      if (abstractArea) {
        const text = abstractArea.value.trim();
        const words = text === '' ? 0 : text.split(/\s+/).length;
        
        if (words > 350) {
          isValid = false;
          
          abstractArea.style.borderColor = 'var(--danger-color)';
          
          const formGroup = abstractArea.closest('.form-group');
          if (formGroup && !formGroup.querySelector('.error-message')) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.textContent = 'Le résumé dépasse la limite de 350 mots';
            errorMsg.style.color = 'var(--danger-color)';
            errorMsg.style.fontSize = 'var(--font-size-sm)';
            errorMsg.style.marginTop = 'var(--spacing-xs)';
            formGroup.appendChild(errorMsg);
          }
        }
      }
      
      if (isValid) {
        // Show loading state
        const submitBtn = submissionForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement en cours...';
        
        // Simulate form submission
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          
          // Show success message
          showAlert('Votre article a été soumis avec succès. Vous recevrez un email de confirmation.', 'success');
          
          // Reset form
          submissionForm.reset();
          
          // Clear file inputs
          fileInputs.forEach(input => {
            input.dispatchEvent(new Event('change'));
          });
          
          // Scroll to top
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        }, 2000);
      } else {
        // Show error message
        showAlert('Veuillez corriger les erreurs dans le formulaire avant de soumettre.', 'danger');
        
        // Scroll to first error
        const firstError = submissionForm.querySelector('[style*="border-color"]');
        if (firstError) {
          firstError.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
          
          // Focus on the field
          firstError.focus();
        }
      }
    });
  }
});