makeLesson("S131", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -150,
        20
      ],
      [
        "set",
        "Nửa",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Thêm",
        1
      ],
      [
        "send",
        "Xếp"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Thêm",
        2
      ],
      [
        "send",
        "Xếp"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xếp"
      ],
      [
        "either",
        [
          "not",
          [
            ">",
            [
              "+",
              [
                "var",
                "Nửa"
              ],
              [
                "var",
                "Thêm"
              ]
            ],
            8
          ]
        ],
        [
          [
            "add",
            "Nửa",
            [
              "var",
              "Thêm"
            ]
          ],
          [
            "push",
            [
              "/",
              [
                "var",
                "Thêm"
              ],
              2
            ],
            "Dãy"
          ],
          [
            "width",
            4
          ],
          [
            "down"
          ],
          [
            "dx",
            [
              "×",
              30,
              [
                "var",
                "Thêm"
              ]
            ]
          ],
          [
            "up"
          ]
        ],
        [
          [
            "say",
            "Vượt 4 phách"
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
        "say",
        [
          "join",
          "Tổng phách = ",
          [
            "/",
            [
              "var",
              "Nửa"
            ],
            2
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nửa",
    "Thêm"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Thêm"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "dx",
        60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nửa": 4,
    "x": -30,
    "penLength": 120,
    "list": "0.5,0.5,1",
    "say": "Tổng phách = 2"
  },
  "hint": "Ô nhịp khác:Giới hạn 3 phách, dự đoán các cách xếp.",
  "positions": [
    [
      -150,
      20
    ],
    [
      175,
      -135
    ],
    [
      -85,
      105
    ],
    [
      -85,
      -85
    ],
    [
      60,
      -85
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    24,
    100,
    80,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ ½ hay 1 để xếp vào dãy trái sang phải. Thẻ ½ chiếm 30 bước, 1 chiếm 60 bước. Nốt nhạc vạch đoạn thật và dừng ở cuối dãy; dãy chỉ có tối đa 4 phách (8 nửa). Nút Tổng phách cho biết tổng; Bạn nhỏ xóa và làm lại.",
    "call": "Vạch nhịp đứng đúng cuối thẻ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nửa": 4,
          "x": -30,
          "penLength": 120,
          "list": "0.5,0.5,1",
          "say": "Tổng phách = 2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nửa": 3,
          "x": -60,
          "penLength": 90,
          "list": "1,0.5",
          "say": "Tổng phách = 1.5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Nửa": 7,
          "x": 60,
          "penLength": 210,
          "list": "1,1,1,0.5",
          "say": "Vượt 4 phách"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Nửa": 0,
          "x": -150,
          "penLength": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      365,
      10,
      106,
      250
    ]
  },
  "printCompact": true,
  "pen": true
});
