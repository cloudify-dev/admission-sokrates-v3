import { LocalStorageService } from './local-storage.service';
import {Injectable} from '@angular/core';
// import * as ClassicEditor from '@sokrates/ckeditor5';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import {CKEditor5} from '@ckeditor/ckeditor5-angular';
import { UploadAdapter } from './upload-adapter';
import { FileService } from './file.service';
import { ConfigService } from './config.service';
// import { Mention } from '@ckeditor/ckeditor5-mention';
// import { Alignment } from '@ckeditor/ckeditor5-alignment';


@Injectable({
  providedIn: 'root',
})
export class CkeditorService {

  private equations = [
    [
      '\\frac{a}{b}',
      '\\sqrt{a}',
      '\\sqrt[a]{b}',
      'a^b',
      'a_b',
      '\\overrightarrow{abc}',
      '\\begin{bmatrix}a & b \\\\c & d \\end{bmatrix} ',
    ],
    [
      '\\neq',
      '\\equiv',
      '\\pi',
      '\\infty',
      '\\sum',
      '\\int',
      '^\\circ',
      '\\leftarrow',
      '\\rightarrow',
    ],
    [
      '\\alpha',
      '\\beta',
      '\\chi',
      '\\Delta',
      '\\Lambda',
      '\\Sigma',
      '\\cos',
      '\\tan',
      '\\sin',
    ],
  ];

  public editor;

  public config = {
    width: 'auto',
    toolbar: {
      items: [
        'heading',
        '|',
        'bold',
        'italic',
        'underline',
        'strikethrough',
        'link',
        'bulletedList',
        'numberedList',
        '|',
        'outdent',
        'indent',
        '|',
        'uploadImage',
        'math',
        'blockQuote',
        'insertTable',
        'mediaEmbed',
        'undo',
        'redo',
      ],
    },
    image: {
      toolbar: [
        'imageStyle:full',
        'imageStyle:side',
        '|',
        'imageTextAlternative',
      ],
      resizeUnit: 'px',
    },
    table: {
      contentToolbar: [
        'tableColumn',
        'tableRow',
        'mergeTableCells',
      ],
    },
    // This value must be kept in sync with the language defined in webpack.config.js.
    language: 'en',
    additionalLanguages: ['id'],
    math: {
      engine: async (equation, element, display, preview) => {
        try {
          if (equation === '') {
            const script1 = document.createElement('script');
            script1.type = 'math/tex';
            script1.innerHTML = equation;

            const spanPreview1 = document.createElement('span');
            spanPreview1.append(script1);

            while (element.lastChild && element.lastChild.tagName === 'SPAN') {
              element.lastChild.remove();
            }

            element.appendChild(spanPreview1);

            setTimeout(() => {
              // @ts-ignore
              MathJax.Hub.Queue(['Typeset', MathJax.Hub, element]);
            }, 0);
          }

          if (!document.getElementById('sokrates-equation-template-1')) {
            // Create Div Element
            for (const [categoryIndex, category] of [...this.equations, []].entries()) {
              const div = document.createElement('div');
              div.id = `sokrates-equation-template-${categoryIndex + 1}`;
              for (const eq of category) {
                // Create Button Element
                const span = document.createElement('span');
                span.className = 'mx-2 border cursor-pointer';
                span.innerHTML = `<script type="math/tex">${eq}</script>`;
                span.onclick = function () {
                  const inputs = document.getElementsByClassName('ck-input-text');
                  const input = inputs[inputs.length - 1];
                  input['value'] += eq + ' ';
                  // @ts-ignore
                  input.onkeyup = ($event) => {
                    if ($event.keyCode === 8 || $event.keyCode === 46) {
                      const script1 = document.createElement('script');
                      script1.type = 'math/tex';
                      script1.innerHTML = input['value'];

                      const spanPreview1 = document.createElement('span');
                      spanPreview1.append(script1);

                      while (element.lastChild.tagName === 'SPAN') {
                        element.lastChild.remove();
                      }

                      element.appendChild(spanPreview1);

                      setTimeout(() => {
                        // @ts-ignore
                        MathJax.Hub.Queue(['Typeset', MathJax.Hub, element]);
                      }, 0);
                    }
                  };
                  // @ts-ignore
                  input.click();
                  // @ts-ignore
                  input.select();
                  input['autofocus'] = true;
                  input['formNoValidate'] = true;
                  input['required'] = false;
                  input['disabled'] = false;

                  const buttons = document.getElementsByClassName('ck-button-save');
                  const button = buttons[buttons.length - 1];
                  button['disabled'] = false;
                  button['ariaDisabled'] = String(false);
                  button['className'] = 'ck ck-button ck-off ck-button-save';

                  const scriptClick = document.createElement('script');
                  scriptClick.type = 'math/tex';
                  scriptClick.innerHTML = eq + ' ';

                  const spanClick = document.createElement('span');
                  spanClick.append(scriptClick);

                  element.appendChild(spanClick);
                  // @ts-ignore
                  MathJax.Hub.Queue(['Typeset', MathJax.Hub, element]);
                };

                // Append to Div
                div.append(span);
              }
              element.append(div);
            }
          }

          const script = document.createElement('script');
          script.type = 'math/tex';
          script.innerHTML = equation;

          const spanPreview = document.createElement('span');
          spanPreview.append(script);

          if (element.lastChild) {
            element.lastChild.remove();
          }
          element.appendChild(spanPreview);

          setTimeout(() => {
            // @ts-ignore
            MathJax.Hub.Queue(['Typeset', MathJax.Hub, element]);
          }, 0);
        } catch (err) {
          element.textContent = 'Rendering error';
        }
      }, // or katex or function. E.g. (equation, element, display) => { ... }
      lazyLoad: undefined,
      outputType: 'script', // or span
      forceOutputType: true, // forces output to use outputType
      enablePreview: true, // Enable preview view
      previewClassName: [], // Class names to add to previews
      popupClassName: [], // Class names to add to math popup balloon
    },
  };

  constructor(
    private fileService: FileService,
    private configService: ConfigService,
    private localStorageService: LocalStorageService,
  ) {
    this.editor = ClassicEditor;
  }

  public onReady(editor: CKEditor5.Editor, pathFile = 'admission/files') {
    // ClassicEditor
    // .create( document.querySelector( '#editor' ), {
    //     plugins: [ Alignment, /* ... */ ],
    //     toolbar: [ 'alignment', /* ... */ ]
    // } )
    // .then( /* ... */ )
    // .catch( /* ... */ );
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
      return new UploadAdapter(loader, pathFile, this.fileService, this.configService, this.localStorageService);
    };
  }

  public onDisabled(editor: CKEditor5.Editor) {
    editor.ui.view.toolbar.element.style.display = 'none';
    editor.ui.isReadOnly = true;
  }

  public onInputChange(editor: CKEditor5.Editor) {
    if (editor.data && editor.data === '@') {
        const dropdownItems = ['Option 1', 'Option 2', 'Option 3'];

        editor.ui.view.toolbar.element.style.display = 'none';

        const dropdown = editor.ui.componentFactory.create('dropdown');

        editor.ui.view.toolbar.element.appendChild(dropdown.render());
    }
  }

//   public onMention(editor: CKEditor5.Editor) {
//     editor
//     .create( document.querySelector( '#editor' ), {
//         plugins: [ Mention, /* ... */ ],
//         mention: {
//             feeds: [
//                 {
//                     marker: '@',
//                     feed: getFeedItems
//                 }
//             ]
//         }
//     } )
//     .then( /* ... */ )
//     .catch( /* ... */ );

//     const items = [
//       { id: '@swarley', userId: '1', name: 'Barney Stinson', link: 'https://www.imdb.com/title/tt0460649/characters/nm0000439' },
//       { id: '@lilypad', userId: '2', name: 'Lily Aldrin', link: 'https://www.imdb.com/title/tt0460649/characters/nm0004989' },
//       { id: '@marry', userId: '3', name: 'Marry Ann Lewis', link: 'https://www.imdb.com/title/tt0460649/characters/nm1130627' },
//       { id: '@marshmallow', userId: '4', name: 'Marshall Eriksen', link: 'https://www.imdb.com/title/tt0460649/characters/nm0781981' },
//       { id: '@rsparkles', userId: '5', name: 'Robin Scherbatsky', link: 'https://www.imdb.com/title/tt0460649/characters/nm1130627' },
//       { id: '@tdog', userId: '6', name: 'Ted Mosby', link: 'https://www.imdb.com/title/tt0460649/characters/nm1102140' }
//   ];

//   function getFeedItems( queryText ) {
//     // As an example of an asynchronous action, return a promise
//     // that resolves after a 100ms timeout.
//     // This can be a server request or any sort of delayed action.
//     return new Promise( resolve => {
//         setTimeout( () => {
//             const itemsToDisplay = items
//                 // Filter out the full list of all items to only those matching the query text.
//                 .filter( isItemMatching )
//                 // Return 10 items max - needed for generic queries when the list may contain hundreds of elements.
//                 .slice( 0, 10 );

//             resolve( itemsToDisplay );
//         }, 100 );
//     } );

//     // Filtering function - it uses the `name` and `username` properties of an item to find a match.
//     function isItemMatching( item ) {
//         // Make the search case-insensitive.
//         const searchString = queryText.toLowerCase();

//         // Include an item in the search results if the name or username includes the current user input.
//         return (
//             item.name.toLowerCase().includes( searchString ) ||
//             item.id.toLowerCase().includes( searchString )
//         );
//     }
//   }
// }
}


