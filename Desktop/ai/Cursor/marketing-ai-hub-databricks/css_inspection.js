// CSS and Element Inspection Tool for Coming Soon Issue
console.log('🔍 CSS Inspection Tool loaded');

// Function to run the inspection
function inspectElementVisibility() {
  console.log('======== ELEMENT VISIBILITY INSPECTION ========');
  
  // Step 1: Find all elements and check their visibility
  const allElements = document.querySelectorAll('*');
  console.log(`Total elements in DOM: ${allElements.length}`);
  
  // Arrays to hold categorized elements
  const hiddenElements = [];
  const visibleElements = [];
  const potentialMainContentElements = [];
  const potentialComingSoonElements = [];
  
  // Check each element
  allElements.forEach(el => {
    const style = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const isVisible = style.display !== 'none' && 
                       style.visibility !== 'hidden' &&
                       style.opacity !== '0' &&
                       rect.width > 0 && 
                       rect.height > 0;
    
    // Check for content that might be main content
    const hasRegularContent = el.innerHTML && (
      el.innerHTML.includes('Marketing AI Hub') ||
      el.innerHTML.includes('Products') ||
      el.innerHTML.includes('Tools') ||
      el.innerHTML.includes('Education')
    );
    
    // Check for coming soon content
    const hasComingSoonContent = el.innerHTML && el.innerHTML.includes('Coming Soon');
    
    if (hasRegularContent && !isVisible) {
      potentialMainContentElements.push({
        element: el,
        tag: el.tagName,
        id: el.id,
        classes: el.className,
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
        position: style.position,
        zIndex: style.zIndex,
        dimensions: `${rect.width}x${rect.height}`,
        content: el.innerHTML.substring(0, 100) + '...'
      });
    }
    
    if (hasComingSoonContent) {
      potentialComingSoonElements.push({
        element: el,
        tag: el.tagName,
        id: el.id,
        classes: el.className,
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
        position: style.position,
        zIndex: style.zIndex,
        dimensions: `${rect.width}x${rect.height}`,
        isVisible: isVisible,
        content: el.innerHTML.substring(0, 100) + '...'
      });
    }
    
    if (!isVisible) {
      hiddenElements.push(el);
    } else {
      visibleElements.push(el);
    }
  });
  
  console.log(`Visible elements: ${visibleElements.length}`);
  console.log(`Hidden elements: ${hiddenElements.length}`);
  
  console.log('------ COMING SOON ELEMENTS ------');
  console.log(`Found ${potentialComingSoonElements.length} Coming Soon elements:`);
  potentialComingSoonElements.forEach((item, i) => {
    console.log(`[${i}] ${item.tag}#${item.id}.${item.classes} - Visible: ${item.isVisible}`);
    console.log(`    Display: ${item.display}, Visibility: ${item.visibility}, Position: ${item.position}, Z-Index: ${item.zIndex}`);
    console.log(`    Dimensions: ${item.dimensions}`);
    console.log(`    Content: ${item.content}`);
    console.log('---');
    
    // Try to force hide Coming Soon elements
    try {
      item.element.style.display = 'none';
      console.log(`    Attempted to hide element`);
    } catch(e) {
      console.log(`    Failed to hide: ${e}`);
    }
  });
  
  console.log('------ HIDDEN CONTENT ELEMENTS ------');
  console.log(`Found ${potentialMainContentElements.length} potentially hidden main content elements:`);
  potentialMainContentElements.forEach((item, i) => {
    console.log(`[${i}] ${item.tag}#${item.id}.${item.classes}`);
    console.log(`    Display: ${item.display}, Visibility: ${item.visibility}, Position: ${item.position}, Z-Index: ${item.zIndex}`);
    console.log(`    Dimensions: ${item.dimensions}`);
    console.log(`    Content: ${item.content}`);
    console.log('---');
    
    // Try to force show main content elements
    try {
      item.element.style.display = 'block';
      item.element.style.visibility = 'visible';
      item.element.style.opacity = '1';
      console.log(`    Attempted to show element`);
    } catch(e) {
      console.log(`    Failed to show: ${e}`);
    }
  });

  console.log('======== CHECK APP LAYOUT ========');
  
  // Look for layout components
  const rootElement = document.getElementById('root');
  if (rootElement) {
    console.log('Root element structure:');
    const rootChildren = Array.from(rootElement.children);
    rootChildren.forEach((child, i) => {
      console.log(`Child ${i}: ${child.tagName}#${child.id}.${child.className}`);
      const style = window.getComputedStyle(child);
      console.log(`    Display: ${style.display}, Visibility: ${style.visibility}, Position: ${style.position}`);
    });
  }

  console.log('======== CSS RULES INSPECTION ========');
  
  // Look for CSS rules that might be hiding content
  const cssRules = [];
  for (let i = 0; i < document.styleSheets.length; i++) {
    try {
      const sheet = document.styleSheets[i];
      const rules = sheet.cssRules || sheet.rules;
      
      for (let j = 0; j < rules.length; j++) {
        const rule = rules[j];
        if (rule.cssText && (
            rule.cssText.includes('display: none') || 
            rule.cssText.includes('visibility: hidden') || 
            rule.cssText.includes('opacity: 0')
           )) {
          cssRules.push({
            selector: rule.selectorText,
            cssText: rule.cssText,
            styleSheet: i
          });
        }
      }
    } catch (e) {
      console.log(`Could not access stylesheet ${i}: ${e}`);
    }
  }
  
  console.log(`Found ${cssRules.length} CSS rules that could hide content:`);
  cssRules.forEach((rule, i) => {
    console.log(`[${i}] ${rule.selector}: ${rule.cssText}`);
  });
  
  // Look for CSS variables that might control visibility
  console.log('======== CSS VARIABLES INSPECTION ========');
  const rootStyles = window.getComputedStyle(document.documentElement);
  const cssVars = Array.from(rootStyles).filter(name => name.startsWith('--'));
  
  console.log(`Found ${cssVars.length} CSS variables:`);
  cssVars.forEach(varName => {
    const value = rootStyles.getPropertyValue(varName).trim();
    console.log(`${varName}: ${value}`);
  });
  
  // Force screen to show all content
  console.log('======== ATTEMPTING GLOBAL FIXES ========');
  
  // Create and inject a style to force visibility
  const overrideStyle = document.createElement('style');
  overrideStyle.textContent = `
    /* Force everything to be visible */
    body * {
      display: block !important;
      visibility: visible !important;
      opacity: 1 !important;
      overflow: visible !important;
    }
    
    /* Hide anything with Coming Soon */
    [class*="coming"], [id*="coming"], [class*="Coming"], [id*="Coming"] {
      display: none !important;
    }
    
    /* Extra specific selectors for Coming Soon components */
    div:has(> div:has(> h1:contains('Coming Soon'))) {
      display: none !important;
    }
  `;
  
  document.head.appendChild(overrideStyle);
  console.log('Injected override styles to force all content to be visible');

  // Try to override any React state for showing Coming Soon
  console.log('Attempting to override React state...');
  try {
    // Find all React instances in DOM
    const reactInstances = [];
    const reactFiber = Object.keys(rootElement).find(key => 
      key.startsWith('__reactFiber$') || 
      key.startsWith('__reactInternalInstance$')
    );
    
    if (reactFiber) {
      console.log('Found React Fiber key:', reactFiber);
      // This is a very advanced technique to manipulate React internals
      // It's risky but might help in identifying the issue
      
      // Attempt to modify React state directly (this is experimental)
      console.log('⚠️ This is an experimental approach that may not work');
      console.log('Try opening React DevTools and setting state manually if this fails');
    }
  } catch (e) {
    console.log('Error accessing React internals:', e);
  }
  
  console.log('CSS Inspection complete. Check the Databricks app logs for results.');
}

// Run the inspection on page load and after a delay
window.addEventListener('load', () => {
  console.log('Page loaded, starting inspection...');
  setTimeout(inspectElementVisibility, 500); // Small delay to ensure everything is rendered
  
  // Run again after 3 seconds in case of delayed rendering
  setTimeout(inspectElementVisibility, 3000);
});

// Run immediately as well, in case we're after page load
setTimeout(inspectElementVisibility, 0); 