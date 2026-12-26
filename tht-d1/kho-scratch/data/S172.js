makeLesson("S172", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Nét",
        20
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Nét",
        [
          "-",
          60,
          [
            "var",
            "Nét"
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
        "send",
        "Kẻ"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -120,
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Kẻ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -120,
        0
      ],
      [
        "penColor",
        "#f8cc65"
      ],
      [
        "width",
        5
      ],
      [
        "repeat",
        [
          "/",
          120,
          [
            "var",
            "Nét"
          ]
        ],
        [
          [
            "down"
          ],
          [
            "dx",
            [
              "var",
              "Nét"
            ]
          ],
          [
            "up"
          ],
          [
            "dx",
            [
              "var",
              "Nét"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nét"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        7
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        [
          "/",
          120,
          [
            "var",
            "Nét"
          ]
        ],
        [
          [
            "down"
          ],
          [
            "dx",
            [
              "var",
              "Nét"
            ]
          ],
          [
            "down"
          ],
          [
            "dx",
            [
              "var",
              "Nét"
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nét": 20,
    "lines": 6,
    "penLength": 120,
    "x": 120
  },
  "hint": "Đường dài:Kẻ 360 bước với nét 30 và khoảng hở 30.",
  "positions": [
    [
      -120,
      0
    ],
    [
      175,
      -125
    ],
    [
      120,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    11,
    26,
    65
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Xe đổi cỡ nét 20 hoặc 40. Bấm vạch đích để Bút kẻ đường dài 240, xen kẽ đoạn vẽ và đoạn hở cùng độ dài. Khi đổi cỡ vẽ lại nét cũ bị xóa.",
    "call": "Làn xe có các khoảng hở đều",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nét": 20,
          "lines": 6,
          "penLength": 120,
          "x": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nét": 40,
          "lines": 3,
          "penLength": 120,
          "x": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nét": 20,
          "lines": 6,
          "penLength": 120,
          "x": 120
        }
      }
    ]
  },
  "pen": true
});
