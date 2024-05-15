import { LocalStorageService } from './local-storage.service';
import {Injectable} from '@angular/core';
import * as ClassicEditor from '@sokrates/ckeditor5';
import {CKEditor5} from '@ckeditor/ckeditor5-angular';
import { UploadAdapter } from './upload-adapter';
import { FileService } from './file.service';
import { ConfigService } from './config.service';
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
    editor.isReadOnly = true;
  }

}
