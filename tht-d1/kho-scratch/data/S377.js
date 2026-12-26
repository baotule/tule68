makeLesson("S377", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -140,
        -55
      ],
      [
        "set",
        "Còn",
        4
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -140,
        -90
      ],
      [
        "repeat",
        3,
        [
          [
            "clone",
            "_myself_"
          ],
          [
            "dx",
            70
          ],
          [
            "dy",
            55
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "pos"
          ],
          [
            "+",
            [
              "ofX",
              "x position",
              "Thỏ"
            ],
            70
          ]
        ],
        [
          [
            "send",
            "Nhảy"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhảy"
      ],
      [
        "dx",
        70
      ],
      [
        "dy",
        55
      ],
      [
        "send",
        "Mất"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mất"
      ],
      [
        "if",
        [
          "=",
          [
            "pos"
          ],
          [
            "-",
            [
              "ofX",
              "x position",
              "Thỏ"
            ],
            140
          ]
        ],
        [
          [
            "hide"
          ],
          [
            "add",
            "Còn",
            -1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Còn"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "-",
        [
          "ofX",
          "x position",
          "Thỏ"
        ],
        210
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Còn": 2,
    "x": 70,
    "y": 110,
    "stepCount": 2
  },
  "hint": "Bậc dài:Thử mất sau ba nhịp.",
  "positions": [
    [
      -140,
      -55
    ],
    [
      170,
      -125
    ],
    [
      -140,
      -90
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    25,
    100
  ],
  "layers": [
    4,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm bậc kế tiếp ở phía trên phải để Thỏ nhảy. Sau mỗi bước, bậc nằm cách Thỏ hai nhịp biến mất; không nhảy ngược. Lên bậc 4 còn đúng hai bậc. Cờ xanh tạo lại.",
    "call": "Hiện số bậc còn nguyên khi lên đỉnh",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              -35
            ],
            "name": "Bậc"
          },
          {
            "point": [
              0,
              20
            ],
            "name": "Bậc"
          },
          {
            "point": [
              70,
              75
            ],
            "name": "Bậc"
          }
        ],
        "expect": {
          "Còn": 2,
          "x": 70,
          "y": 110,
          "stepCount": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              20
            ],
            "name": "Bậc"
          },
          {
            "point": [
              -70,
              -35
            ],
            "name": "Bậc"
          }
        ],
        "expect": {
          "Còn": 4,
          "x": -70,
          "y": 0,
          "stepCount": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              -35
            ],
            "name": "Bậc"
          },
          {
            "point": [
              -140,
              -90
            ],
            "name": "Bậc"
          },
          {
            "point": [
              0,
              20
            ],
            "name": "Bậc"
          }
        ],
        "expect": {
          "Còn": 3,
          "x": 0,
          "y": 55,
          "stepCount": 3
        }
      }
    ]
  },
  "printCompact": true
});
