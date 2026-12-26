makeLesson("S142", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Mã",
        0
      ],
      [
        "set",
        "Số dấu",
        0
      ],
      [
        "set",
        "Đã đi",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Dấu 1"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -145,
        70
      ],
      [
        "say",
        "11"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -145,
        0
      ],
      [
        "say",
        "12"
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        -145,
        -70
      ],
      [
        "say",
        "21"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Số dấu"
          ],
          2
        ],
        [
          [
            "set",
            "Số dấu",
            0
          ],
          [
            "set",
            "Mã",
            0
          ]
        ]
      ],
      [
        "set",
        "Mã",
        [
          "+",
          [
            "×",
            10,
            [
              "var",
              "Mã"
            ]
          ],
          1
        ]
      ],
      [
        "add",
        "Số dấu",
        1
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Số dấu"
          ],
          2
        ],
        [
          [
            "send",
            "Rời bến"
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
            "var",
            "Số dấu"
          ],
          2
        ],
        [
          [
            "set",
            "Số dấu",
            0
          ],
          [
            "set",
            "Mã",
            0
          ]
        ]
      ],
      [
        "set",
        "Mã",
        [
          "+",
          [
            "×",
            10,
            [
              "var",
              "Mã"
            ]
          ],
          2
        ]
      ],
      [
        "add",
        "Số dấu",
        1
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Số dấu"
          ],
          2
        ],
        [
          [
            "send",
            "Rời bến"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Rời bến"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Mã"
            ],
            11
          ],
          [
            "<",
            [
              "pos"
            ],
            0
          ]
        ],
        [
          [
            "go",
            155,
            70
          ],
          [
            "push",
            11,
            "Dãy"
          ],
          [
            "add",
            "Đã đi",
            1
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Rời bến"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Mã"
            ],
            12
          ],
          [
            "<",
            [
              "pos"
            ],
            0
          ]
        ],
        [
          [
            "go",
            155,
            0
          ],
          [
            "push",
            12,
            "Dãy"
          ],
          [
            "add",
            "Đã đi",
            1
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Rời bến"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Mã"
            ],
            21
          ],
          [
            "<",
            [
              "pos"
            ],
            0
          ]
        ],
        [
          [
            "go",
            155,
            -70
          ],
          [
            "push",
            21,
            "Dãy"
          ],
          [
            "add",
            "Đã đi",
            1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mã",
    "Số dấu",
    "Đã đi"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        7,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Mã"
        ],
        21
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã đi": 3,
    "Mã": 11,
    "list": "12,21,11",
    "x": 155,
    "fourthX": 155,
    "fifthX": 155
  },
  "hint": "Tàu thứ tư:Thêm tàu mã 22, kiểm đi mỗi tàu một lần.",
  "positions": [
    [
      -145,
      70
    ],
    [
      -110,
      -125
    ],
    [
      110,
      -125
    ],
    [
      -145,
      0
    ],
    [
      -145,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    35,
    100,
    26,
    26
  ],
  "layers": [
    4,
    3,
    3,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chuông là dấu 1, phao là dấu 2. Gõ hai dấu tạo mã 11, 12, 21 hoặc 22. Ba tàu xếp từ trên xuống có mã lần lượt 11,12,21; chỉ tàu đúng mã chưa đi mới rời bến. Mã 22 không khớp. Nhật ký ghi thứ tự tàu xuất cảng; gõ tiếp tạo mã mới. Không dùng âm.",
    "call": "Hiện thứ tự tàu vừa xuất cảng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 0.3
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đã đi": 3,
          "Mã": 11,
          "list": "12,21,11",
          "x": 155,
          "fourthX": 155,
          "fifthX": 155
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Đã đi": 0,
          "Mã": 22,
          "list": "",
          "x": -145,
          "fourthX": -145,
          "fifthX": -145
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đã đi": 1,
          "Mã": 11,
          "list": "11",
          "x": 155,
          "fourthX": -145
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      300,
      6,
      150,
      75
    ]
  },
  "varPositions": {
    "Mã": [
      6,
      6
    ],
    "Số dấu": [
      135,
      6
    ],
    "Đã đi": [
      6,
      34
    ]
  },
  "printCompact": true
});
