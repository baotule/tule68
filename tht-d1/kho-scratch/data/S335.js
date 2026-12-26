makeLesson("S335", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -80,
        -50
      ],
      [
        "set",
        "Ô",
        1
      ],
      [
        "set",
        "Kết quả",
        "Chờ"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        1,
        "Dãy"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "hide"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "if",
        [
          ">",
          [
            "mx"
          ],
          0
        ],
        [
          [
            "add",
            "Chọn",
            1
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "my"
          ],
          0
        ],
        [
          [
            "add",
            "Chọn",
            2
          ]
        ]
      ],
      [
        "if",
        [
          "contains",
          [
            "join",
            [
              "var",
              "Ô"
            ],
            [
              "var",
              "Chọn"
            ]
          ],
          "Cạnh"
        ],
        [
          [
            "set",
            "Ô",
            [
              "var",
              "Chọn"
            ]
          ],
          [
            "push",
            [
              "var",
              "Ô"
            ],
            "Dãy"
          ],
          [
            "send",
            "Đi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        [
          "item",
          [
            "var",
            "Ô"
          ],
          "XX"
        ],
        [
          "item",
          [
            "var",
            "Ô"
          ],
          "YY"
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Ô"
          ],
          3
        ],
        [
          [
            "set",
            "Kết quả",
            "Ngõ cụt"
          ],
          [
            "send",
            "Cụt"
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Ô"
          ],
          4
        ],
        [
          [
            "set",
            "Kết quả",
            "Đích"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Cụt"
      ],
      [
        "show"
      ]
    ]
  ],
  "vars": [
    "Ô",
    "Chọn",
    "Kết quả"
  ],
  "lists": {
    "XX": [
      -80,
      80,
      -80,
      80
    ],
    "YY": [
      -50,
      -50,
      50,
      50
    ],
    "Cạnh": [
      "12",
      "13",
      "24"
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        2,
        5,
        1
      ],
      "kind": "condition",
      "wrong": [
        "contains",
        [
          "join",
          [
            "var",
            "Chọn"
          ],
          [
            "var",
            "Ô"
          ]
        ],
        "Cạnh"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ô": 4,
    "Kết quả": "Đích",
    "list": "1,2,4",
    "x": 80,
    "y": 50,
    "thirdVisible": 0
  },
  "hint": "Thêm cạnh:Cho C đi tới D nhưng không quay về A.",
  "positions": [
    [
      -80,
      -50
    ],
    [
      170,
      -125
    ],
    [
      -80,
      50
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    19,
    24,
    100,
    100
  ],
  "layers": [
    4,
    3,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bảng có A (1) → B (2) hoặc C (3); B → D (4), C không có lối ra. Bấm ô để xe đi nếu có mũi tên đúng chiều. Không đi ngược. Nếu vào C, Mốc vàng hiện khoanh ngõ cụt. Cờ xanh về A; Dãy là đường đã đi.",
    "call": "Khoanh ô làm xe vào ngõ cụt",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              80,
              -50
            ],
            "name": "Bảng đường"
          },
          {
            "point": [
              -80,
              -50
            ],
            "name": "Bảng đường"
          },
          {
            "point": [
              80,
              50
            ],
            "name": "Bảng đường"
          }
        ],
        "expect": {
          "Ô": 4,
          "Kết quả": "Đích",
          "list": "1,2,4",
          "x": 80,
          "y": 50,
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -80,
              50
            ],
            "name": "Bảng đường"
          },
          {
            "point": [
              80,
              50
            ],
            "name": "Bảng đường"
          }
        ],
        "expect": {
          "Ô": 3,
          "Kết quả": "Ngõ cụt",
          "list": "1,3",
          "x": -80,
          "y": 50,
          "thirdVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              80,
              50
            ],
            "name": "Bảng đường"
          }
        ],
        "expect": {
          "Ô": 1,
          "Kết quả": "Chờ",
          "list": "1",
          "x": -80,
          "y": -50,
          "thirdVisible": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      92,
      80
    ]
  },
  "varPositions": {
    "Ô": [
      115,
      6
    ],
    "Kết quả": [
      240,
      6
    ]
  },
  "printCompact": true
});
