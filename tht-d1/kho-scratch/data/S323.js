makeLesson("S323", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        2
      ],
      [
        "set",
        "B",
        7
      ],
      [
        "set",
        "Cặp",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "+",
          2,
          [
            "mod",
            [
              "+",
              [
                "var",
                "A"
              ],
              1
            ],
            2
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
        "set",
        "B",
        [
          "+",
          7,
          [
            "mod",
            [
              "var",
              "B"
            ],
            2
          ]
        ]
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
            "+",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ],
          10
        ],
        [
          [
            "add",
            "Cặp",
            1
          ],
          [
            "push",
            [
              "join",
              [
                "var",
                "A"
              ],
              [
                "join",
                "+",
                [
                  "var",
                  "B"
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "set",
            "A",
            ""
          ],
          [
            "set",
            "B",
            ""
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "Cặp"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "+",
          [
            "var",
            "A"
          ],
          [
            "var",
            "B"
          ]
        ],
        9
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": "",
    "B": "",
    "Cặp": 1,
    "list": "2+8"
  },
  "hint": "Tổng khác:Thử 9 và đổi một số thẻ.",
  "positions": [
    [
      -100,
      50
    ],
    [
      140,
      -100
    ],
    [
      80,
      50
    ]
  ],
  "upright": true,
  "sizes": [
    35,
    30,
    30
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thẻ số chọn A giữa 2 và 3; Bạn nhỏ chọn B giữa 7 và 8. Bấm Cáo ghép: tổng đúng 10 thì xóa cả hai ô thẻ và thêm một cặp vào danh sách đã dọn. Bấm hai nút để chọn hai thẻ mới. Sai thì hai ô vẫn giữ số.",
    "call": "Đếm các cặp mười đã dọn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": "",
          "B": "",
          "Cặp": 1,
          "list": "2+8"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 2,
          "B": 7,
          "Cặp": 0,
          "list": ""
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
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": "",
          "B": "",
          "Cặp": 2,
          "list": "2+8,3+7"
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
            "actor": 1
          }
        ],
        "expect": {
          "Cặp": 1,
          "list": "2+8"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      155,
      180,
      142,
      150
    ]
  }
});
