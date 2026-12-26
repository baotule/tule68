makeLesson("S169", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Dài",
        30
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "clear"
      ],
      [
        "go",
        -30,
        -20
      ],
      [
        "say",
        "Chọn cạnh"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Dài",
        [
          "-",
          90,
          [
            "var",
            "Dài"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -30,
        -20
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "down"
      ],
      [
        "repeat",
        3,
        [
          [
            "move",
            [
              "var",
              "Dài"
            ]
          ],
          [
            "turn",
            120
          ],
          [
            "add",
            "Cạnh",
            1
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "send",
        "Xong"
      ]
    ],
    [
      1,
      [
        "receive",
        "Xong"
      ],
      [
        "say",
        "Ba cạnh"
      ]
    ]
  ],
  "vars": [
    "Dài",
    "Cạnh"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        8,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "turn",
        90
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dài": 60,
    "Cạnh": 3,
    "x": -30,
    "y": -20,
    "dir": 90,
    "lines": 3,
    "say": "Ba cạnh"
  },
  "hint": "Quay thiếu:Đổi 120 thành 90.",
  "positions": [
    [
      -30,
      -20
    ],
    [
      120,
      40
    ],
    [
      0,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mốc vàng để đổi độ dài 30 hoặc 60; bấm Bút vẽ để xóa và vẽ tam giác ba cạnh bằng nhau. Sau mỗi cạnh quay 120 độ. Bấm chọn lại rồi vẽ khung khác.",
    "call": "Khung ba cạnh bằng nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Dài": 60,
          "Cạnh": 3,
          "x": -30,
          "y": -20,
          "dir": 90,
          "lines": 3,
          "say": "Ba cạnh"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Dài": 30,
          "Cạnh": 3,
          "x": -30,
          "y": -20,
          "dir": 90,
          "lines": 3,
          "say": "Ba cạnh"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Dài": 30,
          "Cạnh": 3,
          "x": -30,
          "y": -20,
          "dir": 90,
          "lines": 3,
          "say": "Ba cạnh"
        }
      }
    ]
  },
  "pen": true
});
