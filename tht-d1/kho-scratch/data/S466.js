makeLesson("S466", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -80,
        -80
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Đến"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đến"
      ],
      [
        "go",
        [
          "×",
          80,
          [
            "round",
            [
              "/",
              [
                "mx"
              ],
              80
            ]
          ]
        ],
        [
          "×",
          80,
          [
            "round",
            [
              "/",
              [
                "my"
              ],
              80
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "×",
          80,
          [
            "round",
            [
              "/",
              [
                "my"
              ],
              80
            ]
          ]
        ],
        [
          "×",
          80,
          [
            "round",
            [
              "/",
              [
                "mx"
              ],
              80
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 80,
    "y": -80
  },
  "hint": "Thêm ô:Đổi sân thành 4×4 ô, cạnh 60.",
  "positions": [
    [
      -80,
      -80
    ],
    [
      165,
      -115
    ],
    [
      0,
      0
    ],
    [
      0,
      -130
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    25,
    100,
    65
  ],
  "layers": [
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm một ô trong sân 3×3 (cột từ trái, hàng từ dưới). Xe đến đúng tâm ô. Tọa độ x và y là 80 nhân chỉ số cột/hàng tính từ tâm. Cờ xanh đưa xe về ô trái dưới.",
    "call": "Xe hiện đúng ô đã gọi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              64,
              -70
            ],
            "name": "Trường học"
          }
        ],
        "expect": {
          "x": 80,
          "y": -80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -65,
              -10
            ],
            "name": "Trường học"
          }
        ],
        "expect": {
          "x": -80,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              9,
              78
            ],
            "name": "Trường học"
          }
        ],
        "expect": {
          "x": 0,
          "y": 80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              15,
              12
            ],
            "name": "Trường học"
          }
        ],
        "expect": {
          "x": 0,
          "y": 0
        }
      }
    ]
  }
});
